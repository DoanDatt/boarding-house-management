import { PrismaPg } from '@prisma/adapter-pg';
import { hash } from 'bcrypt';
import { PrismaClient } from '../generated/prisma/client';
import envConfig from '../shared/config';
import { RoleName } from '../shared/constants/role.constant';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: envConfig.DATABASE_URL }),
});

async function main() {
  // 1. Tạo 3 role (chạy lại nhiều lần cũng không bị trùng)
  for (const name of Object.values(RoleName)) {
    await prisma.role.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // 2. Tạo tài khoản admin
  const adminRole = await prisma.role.findUniqueOrThrow({
    where: { name: RoleName.Admin },
  });
  const hashedPassword = await hash(envConfig.ADMIN_PASSWORD, 10);

  const admin = await prisma.user.upsert({
    where: { email: envConfig.ADMIN_EMAIL },
    update: {},
    create: {
      email: envConfig.ADMIN_EMAIL,
      name: envConfig.ADMIN_NAME,
      phoneNumber: envConfig.ADMIN_PHONE_NUMBER,
      password: hashedPassword,
      roleId: adminRole.id,
    },
  });

  console.log(
    `Seed xong: ${Object.values(RoleName).length} role, admin ${admin.email}`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
