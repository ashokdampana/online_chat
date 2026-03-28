const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const {
    getAllUsers,
    getOrCreateChat,
    getUserChats,
    getChatMessages,
} = require('../controllers/chatController');

// Protect all routes with authentication
router.use(protect);

// Get all users except current user
router.get('/users', getAllUsers);

// Get user's all chats
router.get('/', getUserChats);

// Get or create 1-on-1 chat
router.post('/create', getOrCreateChat);

// Get messages of a specific chat
router.get('/:chatId/messages', getChatMessages);

module.exports = router;
