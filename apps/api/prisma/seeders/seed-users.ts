import { PrismaClient } from '../../src/generated/prisma/client.js';
import { seedUsersData } from '../seed-data/users.js';

export async function seedUsers(prisma: PrismaClient) {
  const result = await prisma.user.createMany({
    data: seedUsersData,
    skipDuplicates: true,
  });

  console.log(`Created ${result.count} users`);
}
