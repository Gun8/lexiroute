import { Prisma } from '../../src/generated/prisma/client.js';

export const seedUsersData: Prisma.UserCreateManyInput[] = [
  {
    email: 'dev@lexiroute.local',
  },
] satisfies Prisma.UserCreateManyInput[];
