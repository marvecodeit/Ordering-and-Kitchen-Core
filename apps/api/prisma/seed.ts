import 'dotenv/config';
import { PrismaClient, Role } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  const company = await prisma.company.upsert({
    where: { id: 'seed-company-1' },
    update: {},
    create: {
      id: 'seed-company-1',
      name: 'Demo Company',
    },
  });

  const outlet = await prisma.outlet.upsert({
    where: { companyId_code: { companyId: company.id, code: 'MAIN' } },
    update: {},
    create: {
      companyId: company.id,
      name: 'Main Outlet',
      code: 'MAIN',
    },
  });

  const passwordHash = await argon2.hash('ChangeMe123!');

  const admin = await prisma.user.upsert({
    where: {
      companyId_email: {
        companyId: company.id,
        email: 'admin@example.com',
      },
    },
    update: {},
    create: {
      companyId: company.id,
      outletId: outlet.id,
      name: 'Admin',
      email: 'admin@example.com',
      passwordHash,
      role: Role.ADMINISTRATOR,
    },
  });

  console.log('Seed complete:', {
    companyId: company.id,
    outletId: outlet.id,
    adminUserId: admin.id,
  });
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
