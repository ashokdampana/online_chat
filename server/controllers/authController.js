const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const AppError = require('../utils/AppError');
const generateToken = require('../utils/tokens')


// Register
const register = asyncHandler(async (req, res, next) => {
    const { username, email, password } = req.body;

    const user = await User.findOne({ email });
    if (user) {
        throw new AppError('User already exists', 400);
    }

    const newUser = new User({ username, email, password });
    await newUser.save();

    const token = generateToken(newUser._id);
    res.status(201).json({ token, user: { username: newUser.username, email: newUser.email } });
});


// Login
const login = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        throw new AppError('Invalid credentials', 400);
    }
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
        throw new AppError('Invalid credentials', 400);
    }

    const token = generateToken(user._id);
    res.json({ token, user: { username: user.username, email: user.email } });
});


// Get current user
const getMe = asyncHandler(async (req, res, next) => {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
        throw new AppError('User not found', 404);
    }
    res.json({ user: { username: user.username, email: user.email, role: user.role } });
});


module.exports = { register, login, getMe };