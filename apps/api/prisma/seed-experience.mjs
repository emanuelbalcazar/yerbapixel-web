/**
 * Seed del portfolio (experience_items).
 * Idempotente: borra category experience/skill y vuelve a insertar.
 *
 * Uso (desde apps/api):
 *   node --env-file=.env prisma/seed-experience.mjs
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const ITEMS = [
  {
    roleTitle: 'Inicio en programación',
    companyOrProject: 'Personal',
    period: '2018–hoy',
    description:
      'Ocho años construyendo sistemas: JavaScript, bases SQL y trabajo en equipo. Interés constante en nuevas tecnologías y desafíos que obliguen a actualizarse.',
    tags: ['JavaScript', 'SQL'],
    category: 'experience',
    sortOrder: 0,
  },
  {
    roleTitle: 'Primer juego — El Último Juramento',
    companyOrProject: 'YerbaPixel Games',
    period: 'Sep 2026–hoy',
    description:
      'Primer cartucho propio: platformer medieval en Godot 4. Demo publicada en itch.io.',
    tags: ['Godot 4', 'Pixel'],
    category: 'experience',
    sortOrder: 1,
  },
  {
    roleTitle: 'JavaScript',
    companyOrProject: 'Web',
    period: '4',
    description: 'Lenguaje principal en el día a día.',
    tags: ['JS'],
    category: 'skill',
    sortOrder: 0,
  },
  {
    roleTitle: 'SQL / bases de datos',
    companyOrProject: 'Web',
    period: '3',
    description: 'Modelado y consultas en sistemas reales.',
    tags: ['SQL'],
    category: 'skill',
    sortOrder: 1,
  },
  {
    roleTitle: 'React',
    companyOrProject: 'Web',
    period: '4',
    description: 'UI de producto y componentes.',
    tags: ['React'],
    category: 'skill',
    sortOrder: 2,
  },
  {
    roleTitle: 'Next.js',
    companyOrProject: 'Web',
    period: '4',
    description: 'Apps full-stack y front del portal.',
    tags: ['Next.js'],
    category: 'skill',
    sortOrder: 3,
  },
  {
    roleTitle: 'NestJS',
    companyOrProject: 'Web',
    period: '3',
    description: 'APIs y módulos del backend YerbaPixel.',
    tags: ['Nest'],
    category: 'skill',
    sortOrder: 4,
  },
  {
    roleTitle: 'Godot 4',
    companyOrProject: 'Juegos',
    period: '1',
    description: 'Novato: aprendiendo GDScript y el pipeline del platformer.',
    tags: ['Godot'],
    category: 'skill',
    sortOrder: 5,
  },
];

async function main() {
  await prisma.experienceItem.deleteMany({
    where: { category: { in: ['experience', 'skill'] } },
  });
  await prisma.experienceItem.createMany({ data: ITEMS });
  console.log(`Experience: ${ITEMS.length} ítems sembrados`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
