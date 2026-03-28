const Chat = require("../models/Chat");
const Message = require("../models/Message");
const User = require("../models/User");
const asyncHandler = require("express-async-handler");
const AppError = require("../utils/AppError");

// Get all users
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({ _id: { $ne: req.user.id } }).select("-password");
  res.status(200).json({
    success: true,
    users,
  });
});

// Get or create 1-on-1 chat
const getOrCreateChat = asyncHandler(async (req, res) => {
  const { receiverId } = req.body;
  const userId = req.user.id;

  if (!receiverId) {
    throw new AppError("Receiver ID is required", 400);
  }

  let chat = await Chat.findOne({ users: { $all: [userId, receiverId] } })
    .populate("users", "-password");

  if (!chat) {
    chat = await Chat.create({ users: [userId, receiverId] });
    chat = await chat.populate("users", "-password");
  }

  res.status(200).json({
    success: true,
    chat,
  });
});

// Get user's chats
const getUserChats = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const chats = await Chat.find({ users: userId })
    .populate("users", "-password")
    .sort({ updatedAt: -1 });

  res.status(200).json({
    success: true,
    chats,
  });
});

// Get chat messages
const getChatMessages = asyncHandler(async (req, res) => {
  const { chatId } = req.params;

  const messages = await Message.find({ chat: chatId })
    .populate("sender", "username email")
    .sort({ createdAt: 1 });

  res.status(200).json({
    success: true,
    messages,
  });
});

// Socket event handlers
const onlineUsers = {}; // Track online users in memory

const userOnline = (socket, userId, io) => {
  onlineUsers[userId] = socket.id;
  io.emit("online_users", Object.keys(onlineUsers));
};

const userDisconnect = (socket, io) => {
  const userId = Object.keys(onlineUsers).find(
    (key) => onlineUsers[key] === socket.id
  );
  if (userId) {
    delete onlineUsers[userId];
    io.emit("online_users", Object.keys(onlineUsers));
  }
};

const sendMessage = async (
  { chatId, senderId, content },
  socket,
  io
) => {
  try {
    const message = await Message.create({ chat: chatId, sender: senderId, content });
    const populatedMessage = await message.populate("sender", "username email");

    io.emit("receive_message", populatedMessage);
  } catch (error) {
    socket.emit("message_error", { error: error.message });
  }
};

const typing = ({ chatId, senderId, receiverId }, io) => {
  if (onlineUsers[receiverId]) {
    io.to(onlineUsers[receiverId]).emit("typing", { chatId, senderId });
  }
};

const stopTyping = ({ chatId, senderId, receiverId }, io) => {
  if (onlineUsers[receiverId]) {
    io.to(onlineUsers[receiverId]).emit("stop_typing", { chatId, senderId });
  }
};

module.exports = {
  getAllUsers,
  getOrCreateChat,
  getUserChats,
  getChatMessages,
  userOnline,
  userDisconnect,
  sendMessage,
  typing,
  stopTyping,
};