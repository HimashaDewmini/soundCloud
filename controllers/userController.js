const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');
const generateToken = require('../utils/generateToken');

// Register a new user
const registerUser = async (req, res) => {
    const { email, password, role } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
    }

    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        return res.status(400).json({ error: 'User already exists with this email.' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                role: role || 'USER',
            }
        });

        const token = generateToken(user);
        res.status(201).json({ user, token });
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: 'Server error while registering user.' });
    }
};

// Login user
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (!user) {
        return res.status(400).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({ error: 'Invalid email or password.' });
    }

    const token = generateToken(user);
    res.status(200).json({ user, token });
};

// Get all users
const getUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            include: { orders: true }
        });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching users.' });
    }
};

// Get user by ID
const getUserById = async (req, res) => {
    const userId = parseInt(req.params.id);
    try {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: { orders: true }
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found.' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching user.' });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUsers,
    getUserById
};
