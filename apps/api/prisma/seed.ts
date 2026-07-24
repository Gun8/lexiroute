import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { seedTags } from './seeders/seed-tags.js';
import { seedWords } from './seeders/seed-words.js';
import { seedWordSenses } from './seeders/seed-word-senses.js';
import { seedWordSenseTags } from './seeders/seed-work-sense-tags.js';
import { seedUsers } from './seeders/seed-users.js';
import { seedUserVocabulary } from './seeders/seed-user-vocabulary.js';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined');
}

const pool = new Pool({
  connectionString,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function main(): Promise<void> {
  await seedTags(prisma);
  await seedWords(prisma);
  await seedWordSenses(prisma);
  await seedWordSenseTags(prisma);
  await seedUsers(prisma);
  await seedUserVocabulary(prisma);
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (error: unknown) => {
    console.error('Seed failed:', error);

    await prisma.$disconnect();
    await pool.end();

    process.exit(1);
  });
