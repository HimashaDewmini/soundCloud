import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Create Admin
  await prisma.admin.create({
    data: {
      email: 'admin@soundcloudboost.com',
      password: 'securepassword',
    },
  });

  // Create Categories
  const musicCat = await prisma.category.create({
    data: { name: 'Music' },
  });
  const podcastCat = await prisma.category.create({
    data: { name: 'Podcast' },
  });

  // Create Packages
  const package1 = await prisma.package.create({
    data: {
      title: 'Starter Boost',
      description: 'Get 100 plays on your track.',
      price: 9.99,
      deliveryDays: 2,
      imageUrl: null,
      categoryId: musicCat.id,
    },
  });
  const package2 = await prisma.package.create({
    data: {
      title: 'Pro Boost',
      description: 'Get 1000 plays and 50 likes.',
      price: 49.99,
      deliveryDays: 5,
      imageUrl: null,
      categoryId: musicCat.id,
    },
  });

  // Create Users
  const user1 = await prisma.user.create({
    data: {
      email: 'user1@example.com',
      password: 'user1pass',
    },
  });

  // Create Orders
  await prisma.order.create({
    data: {
      email: 'user1@example.com',
      quantity: 1,
      totalPrice: 9.99,
      paymentMethod: 'PayPal',
      packageId: package1.id,
      userId: user1.id,
    },
  });
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());