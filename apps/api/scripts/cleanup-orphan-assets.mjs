/**
 * Lista imágenes de `game-assets` que ya no aparecen en la base.
 * Por defecto solo muestra la lista. Con --delete las borra.
 *
 *   npm run storage:orphans
 *   npm run storage:orphans:delete
 *
 * Conserva archivos subidos en las últimas 24 horas, para no borrar
 * una imagen elegida en un formulario que todavía no se guardó.
 */
import { createClient } from '@supabase/supabase-js';
import { PrismaClient } from '@prisma/client';

const BUCKET = 'game-assets';
const PAGE_SIZE = 100;
const GRACE_MS = 24 * 60 * 60 * 1000;
const DELETE_BATCH = 100;
const REFERENCE_PATTERN =
  /\/storage\/v1\/(?:object\/(?:public|sign)|render\/image\/public)\/game-assets\/([^"'\\\s)\]}>?#,{}]+)/g;

const args = process.argv.slice(2);
const unknown = args.filter((arg) => arg !== '--delete' && arg !== 'delete');
if (unknown.length > 0) {
  console.error(`Argumento desconocido: ${unknown.join(', ')}`);
  console.error('Uso: npm run storage:orphans');
  console.error('Para borrar: npm run storage:orphans:delete');
  process.exit(1);
}
// npm se queda con `--delete` si se escribe sin `--` delante, y lo deja en esta variable.
const npmDelete = process.env.npm_config_delete === 'true';
const shouldDelete = args.includes('--delete') || args.includes('delete') || npmDelete;

const url = process.env.SUPABASE_URL;
const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceRole) {
  console.error('Faltan SUPABASE_URL y/o SUPABASE_SERVICE_ROLE_KEY en el .env');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error('Falta DATABASE_URL en el .env');
  process.exit(1);
}

const supabase = createClient(url, serviceRole, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const prisma = new PrismaClient();

function quoteIdent(name) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
    throw new Error(`Identificador inesperado: ${name}`);
  }
  return `"${name}"`;
}

function decodePath(path) {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

/** Junta paths de game-assets citados en cualquier texto de las tablas públicas. */
async function collectReferencedPaths() {
  const columns = await prisma.$queryRaw`
    SELECT table_name, column_name
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND (
        data_type IN ('text', 'character varying', 'json', 'jsonb')
        OR data_type = 'ARRAY'
      )
  `;

  const referenced = new Set();
  for (const column of columns) {
    const table = quoteIdent(column.table_name);
    const field = quoteIdent(column.column_name);
    const rows = await prisma.$queryRawUnsafe(
      `SELECT ${field}::text AS value FROM public.${table} WHERE ${field} IS NOT NULL`,
    );
    for (const row of rows) {
      const value = String(row.value ?? '');
      for (const match of value.matchAll(REFERENCE_PATTERN)) {
        const path = decodePath(match[1]).replace(/\/+$/, '');
        if (path && !path.includes('..')) {
          referenced.add(path);
        }
      }
    }
  }
  return referenced;
}

async function listFolder(prefix) {
  const files = [];
  let offset = 0;

  for (;;) {
    const { data, error } = await supabase.storage.from(BUCKET).list(prefix, {
      limit: PAGE_SIZE,
      offset,
      sortBy: { column: 'name', order: 'asc' },
    });
    if (error) {
      throw new Error(`No se pudo listar ${prefix || BUCKET}: ${error.message}`);
    }

    const page = data ?? [];
    for (const item of page) {
      const path = prefix ? `${prefix}/${item.name}` : item.name;
      if (item.name === '.emptyFolderPlaceholder') continue;

      // Las carpetas no tienen id.
      if (item.id === null) {
        files.push(...(await listFolder(path)));
        continue;
      }

      files.push({
        path,
        createdAt: item.created_at ?? item.updated_at ?? null,
      });
    }

    if (page.length < PAGE_SIZE) break;
    offset += PAGE_SIZE;
  }

  return files;
}

function isRecent(createdAt, now) {
  if (!createdAt) return true;
  const time = Date.parse(createdAt);
  if (Number.isNaN(time)) return true;
  return now - time < GRACE_MS;
}

async function main() {
  const [referenced, files] = await Promise.all([
    collectReferencedPaths(),
    listFolder(''),
  ]);

  const now = Date.now();
  const orphans = [];
  const recentUnused = [];

  for (const file of files) {
    if (referenced.has(file.path)) continue;
    if (isRecent(file.createdAt, now)) {
      recentUnused.push(file.path);
      continue;
    }
    orphans.push(file.path);
  }

  console.log(shouldDelete ? 'Modo: borrar huérfanos' : 'Modo: solo listar, no se borra nada');
  console.log(`Archivos en ${BUCKET}: ${files.length}`);
  console.log(`Referencias encontradas en la base: ${referenced.size}`);
  console.log(`Sin uso, subidos hace menos de 24 h (se conservan): ${recentUnused.length}`);
  for (const path of recentUnused) {
    console.log(`  reciente  ${path}`);
  }

  console.log(`Huérfanos: ${orphans.length}`);
  for (const path of orphans) {
    console.log(`  huérfano  ${path}`);
  }

  if (!shouldDelete) {
    if (orphans.length > 0) {
      console.log('No se borró nada. Para borrar estos huérfanos: npm run storage:orphans:delete');
    }
    return;
  }

  if (orphans.length === 0) {
    console.log('No hay huérfanos para borrar.');
    return;
  }

  let removed = 0;
  for (let index = 0; index < orphans.length; index += DELETE_BATCH) {
    const batch = orphans.slice(index, index + DELETE_BATCH);
    const { data, error } = await supabase.storage.from(BUCKET).remove(batch);
    if (error) {
      throw new Error(`No se pudieron borrar archivos: ${error.message}`);
    }
    removed += data?.length ?? batch.length;
  }
  console.log(`Borrados: ${removed}`);
}

try {
  await main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
