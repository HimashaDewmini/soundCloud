const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

// Create a new package
const createPackage = async (req, res) => {
  const { title, description, price, deliveryDays, imageUrl, categoryId } = req.body;

  try {
    const newPackage = await prisma.package.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        deliveryDays: parseInt(deliveryDays),
        imageUrl,
        categoryId: parseInt(categoryId),
      },
    });
    res.status(201).json(newPackage);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create package', details: error.message });
  }
};

// Get all packages
const getPackages = async (req, res) => {
  try {
    const packages = await prisma.package.findMany({
      include: { category: true },
    });
    res.json(packages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch packages' });
  }
};

// Get single package by ID
const getPackageById = async (req, res) => {
  const { id } = req.params;
  try {
    const pack = await prisma.package.findUnique({
      where: { id: parseInt(id) },
      include: { category: true },
    });
    if (!pack) {
      return res.status(404).json({ error: 'Package not found' });
    }
    res.json(pack);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch package' });
  }
};

// Update package
const updatePackage = async (req, res) => {
  const { id } = req.params;
  const { title, description, price, deliveryDays, imageUrl, categoryId } = req.body;

  try {
    const updatedPackage = await prisma.package.update({
      where: { id: parseInt(id) },
      data: {
        title,
        description,
        price: parseFloat(price),
        deliveryDays: parseInt(deliveryDays),
        imageUrl,
        categoryId: parseInt(categoryId),
      },
    });
    res.json(updatedPackage);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update package', details: error.message });
  }
};

// Delete package
const deletePackage = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.package.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: 'Package deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete package' });
  }
};

module.exports = {
  createPackage,
  getPackages,
  getPackageById,
  updatePackage,
  deletePackage,
};
