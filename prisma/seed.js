import { PrismaClient, Role } from '../generated/prisma';

const prisma = new PrismaClient();

async function main() {
  // Create Users
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: 'adminpass',
      role: Role.ADMIN,
    },
  });

  const user = await prisma.user.create({
    data: {
      email: 'user@example.com',
      password: 'userpass',
      role: Role.USER,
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
      title: 'Basic Music Package',
      description: 'Simple music production',
      price: 49.99,
      deliveryDays: 3,
      categoryId: musicCat.id,
      imageUrl: 'https://example.com/music1.jpg',
    },
  });

  const package2 = await prisma.package.create({
    data: {
      title: 'Podcast Editing',
      description: 'Professional podcast editing',
      price: 79.99,
      deliveryDays: 5,
      categoryId: podcastCat.id,
      imageUrl: 'https://example.com/podcast1.jpg',
    },
  });

  // Create Orders
  await prisma.order.create({
    data: {
      email: user.email,
      quantity: 1,
      totalPrice: package1.price,
      paymentMethod: 'Credit Card',
      packageId: package1.id,
      userId: user.id,
    },
  });

  await prisma.order.create({
    data: {
      email: admin.email,
      quantity: 2,
      totalPrice: package2.price * 2,
      paymentMethod: 'PayPal',
      packageId: package2.id,
      userId: admin.id,
    },
  });
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());