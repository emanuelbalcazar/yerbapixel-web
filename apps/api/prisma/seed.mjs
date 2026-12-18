/**
 * Seed one-shot del admin del estudio.
 * Crea (o repara) Auth + profile admin. No hace falta claim ni registro manual.
 *
 * Requiere en .env:
 *   SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD
 * Opcional:
 *   SEED_ADMIN_USERNAME, SEED_ADMIN_NAME
 * También: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, DATABASE_URL
 */
import { createClient } from '@supabase/supabase-js';
import { PrismaClient } from '@prisma/client';

const email = process.env.SEED_ADMIN_EMAIL?.trim();
const password = process.env.SEED_ADMIN_PASSWORD;
const username =
  process.env.SEED_ADMIN_USERNAME?.trim() ||
  (email ? email.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '_').slice(0, 28) : 'admin');
const name = process.env.SEED_ADMIN_NAME?.trim() || username;

if (!email || !password) {
  console.error('Faltan SEED_ADMIN_EMAIL y/o SEED_ADMIN_PASSWORD en el .env');
  process.exit(1);
}

if (password.length < 6) {
  console.error('SEED_ADMIN_PASSWORD debe tener al menos 6 caracteres');
  process.exit(1);
}

const url = process.env.SUPABASE_URL;
const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceRole) {
  console.error('Faltan SUPABASE_URL y/o SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(url, serviceRole, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const prisma = new PrismaClient();

async function findAuthUserIdByEmail(targetEmail) {
  const perPage = 200;
  let page = 1;
  for (;;) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage });
    if (error) throw error;
    const hit = data.users.find(
      (u) => u.email?.toLowerCase() === targetEmail.toLowerCase(),
    );
    if (hit) return hit.id;
    if (data.users.length < perPage) return null;
    page += 1;
  }
}

/** Auth listo para login: email confirmado, password y metadata del seed. */
async function ensureAuthUser() {
  const created = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { username, name },
  });

  if (!created.error && created.data.user) {
    console.log(`Auth: creado ${email} (${created.data.user.id})`);
    return created.data.user.id;
  }

  const msg = created.error?.message?.toLowerCase() ?? '';
  const already =
    msg.includes('already') ||
    msg.includes('registered') ||
    msg.includes('exists');
  if (!already) {
    throw created.error;
  }

  const userId = await findAuthUserIdByEmail(email);
  if (!userId) {
    throw new Error(
      `Auth ya tiene ese email pero no se pudo resolver el id: ${created.error.message}`,
    );
  }

  const updated = await supabase.auth.admin.updateUserById(userId, {
    password,
    email_confirm: true,
    user_metadata: { username, name },
  });
  if (updated.error) throw updated.error;

  console.log(`Auth: actualizado ${email} (${userId})`);
  return userId;
}

async function ensureAdminProfile(userId) {
  // Si el username está tomado por otro id, no pisamos: usamos uno derivado.
  const taken = await prisma.profile.findUnique({ where: { username } });
  const safeUsername =
    taken && taken.id !== userId
      ? `${username}_${userId.slice(0, 4)}`
      : username;

  const profile = await prisma.profile.upsert({
    where: { id: userId },
    create: {
      id: userId,
      username: safeUsername,
      name,
      role: 'admin',
    },
    update: {
      username: safeUsername,
      name,
      role: 'admin',
      bannedAt: null,
    },
  });

  console.log(`Profile: admin @${profile.username} (${profile.id})`);
  return profile;
}

async function main() {
  const userId = await ensureAuthUser();
  // El trigger puede haber insertado el profile como `user`; el upsert lo deja admin.
  await ensureAdminProfile(userId);
  console.log('Seed admin OK. Ya podés entrar con SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
