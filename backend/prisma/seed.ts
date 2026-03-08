import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const managerPassword = await bcrypt.hash('manager123', 10);
  const storeKeeperPassword = await bcrypt.hash('keeper123', 10);

  const manager = await prisma.user.upsert({
    where: { email: 'manager@slooze.com' },
    update: {},
    create: {
      email: 'manager@slooze.com',
      password: managerPassword,
      role: 'MANAGER',
    },
  });

  const keeper = await prisma.user.upsert({
    where: { email: 'keeper@slooze.com' },
    update: {},
    create: {
      email: 'keeper@slooze.com',
      password: storeKeeperPassword,
      role: 'STORE_KEEPER',
    },
  });

  console.log('Seeded users:', { manager: manager.email, keeper: keeper.email });

  const products = [
    { name: 'Gold Bar', description: '99.9% Pure Gold', price: 50000, stock: 10, category: 'Metals' },
    { name: 'Silver Coin', description: 'Collectible Silver', price: 100, stock: 500, category: 'Metals' },
    { name: 'Crude Oil Barrel', description: 'Brent Crude', price: 75, stock: 1000, category: 'Energy' },
  ];

  for (const product of products) {
    const existing = await prisma.product.findFirst({ where: { name: product.name } });
    if (!existing) {
        await prisma.product.create({ data: product });
    }
  }

  console.log('Seeded sample products');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
