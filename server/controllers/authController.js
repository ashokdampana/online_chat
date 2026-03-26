
const config = require('../configs/config');
const User = require('../models/User.js');
const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError.js');


const register = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        throw new AppError('Please fill in all fields', 400);
    }
    const userExists = await User.findOne({ email });
    if (userExists) {
        throw new AppError('User already exists', 400);
    }
    const newUser = await User.create({ username, email, password });
    if (!newUser) {
        throw new AppError('Failed to create user', 500);
    }
    res.status(201).json({
        success: true,
        message: 'User registered successfully',
    });
})


const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw new AppError('Please fill in all fields', 400);
    }
    const user = await User.findOne({ email });
    if (!user) {
        throw new AppError('Invalid User credentials', 401);
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        throw new AppError('Invalid User credentials', 401);
    }
    const token = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: '1d'});
    res.status(200).json({
        success: true,
        message: "User logged in successfully",
        user: { id: user._id, username: user.username, email: user.email },
        token
    });
})


module.exports = {
    register,
    login,
}