// controllers/orderController.js
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

const getOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        package: true,
        user: true,
      },
    });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders.' });
  }
};

const getOrderById = async (req, res) => {
  const { id } = req.params;
  try {
    const order = await prisma.order.findUnique({
      where: { id: parseInt(id) },
      include: {
        package: true,
        user: true,
      },
    });
    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order.' });
  }
};

const createOrder = async (req, res) => {
  const { email, quantity, totalPrice, paymentMethod, packageId, userId } = req.body;
  try {
    const newOrder = await prisma.order.create({
      data: {
        email,
        quantity,
        totalPrice,
        paymentMethod,
        packageId,
        userId,
      },
    });
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order.' });
  }
};

const updateOrder = async (req, res) => {
  const { id } = req.params;
  const { email, quantity, totalPrice, paymentMethod, packageId, userId } = req.body;
  try {
    const updatedOrder = await prisma.order.update({
      where: { id: parseInt(id) },
      data: {
        email,
        quantity,
        totalPrice,
        paymentMethod,
        packageId,
        userId,
      },
    });
    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order.' });
  }
};

const deleteOrder = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.order.delete({
      where: { id: parseInt(id) },
    });
    res.status(200).json({ message: 'Order deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete order.' });
  }
};

module.exports = {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};
