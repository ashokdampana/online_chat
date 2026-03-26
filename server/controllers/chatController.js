
const Chat = require("../models/Chat");
const Message = require("../models/Message");
const User = require("../models/User");




// const onlineUsers = {}; // Track online users in memory

// // User comes online
// const userOnline = async (socket, userId, io) => {
//   onlineUsers[userId] = socket.id;
//   await User.findByIdAndUpdate(userId, { isOnline: true });
//   io.emit('online_users', Object.keys(onlineUsers));
// };

// // User disconnects
// const userDisconnect = async (socket, io) => {
//   const userId = Object.keys(onlineUsers).find(key => onlineUsers[key] === socket.id);
//   if (userId) {
//     delete onlineUsers[userId];
//     await User.findByIdAndUpdate(userId, { isOnline: false, lastSeen: new Date() });
//     io.emit('online_users', Object.keys(onlineUsers));
//   }
// };

// // Get or create 1-1 chat
// const getOrCreateChat = async (userId, receiverId) => {
//   let chat = await Chat.findOne({ users: { $all: [userId, receiverId] } });
//   if (!chat) {
//     chat = await Chat.create({ users: [userId, receiverId] });
//   }
//   return chat;
// };

// // Send message
// const sendMessage = async ({ chatId, senderId, receiverId, content }, socket, io) => {
//   const message = await Message.create({ chat: chatId, sender: senderId, content });

//   // Emit to sender and receiver
//   if (onlineUsers[receiverId]) io.to(onlineUsers[receiverId]).emit('receive_message', message);
//   io.to(socket.id).emit('receive_message', message);
// };

// // Typing indicators
// const typing = ({ chatId, senderId, receiverId }, io) => {
//   if (onlineUsers[receiverId]) io.to(onlineUsers[receiverId]).emit('typing', { chatId, senderId });
// };
// const stopTyping = ({ chatId, senderId, receiverId }, io) => {
//   if (onlineUsers[receiverId]) io.to(onlineUsers[receiverId]).emit('stop_typing', { chatId, senderId });
// };

// module.exports = {
//   userOnline,
//   userDisconnect,
//   getOrCreateChat,
//   sendMessage,
//   typing,
//   stopTyping,
// };