const socketIO = require("socket.io");
const User = require("../models/User");

let onlineUsers = {};

const initSocket = (server) => {
  const io = socketIO(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {

    socket.on("setup", async (userId) => {
      socket.join(userId);
      onlineUsers[userId] = socket.id;

      await User.findByIdAndUpdate(userId, { online: true });
      io.emit("userOnline", userId);
    });

    socket.on("joinChat", (chatId) => {
      socket.join(chatId);
    });

    socket.on("typing", (chatId) => {
      socket.to(chatId).emit("typing");
    });

    socket.on("stopTyping", (chatId) => {
      socket.to(chatId).emit("stopTyping");
    });

    socket.on("newMessage", (message) => {
      socket.to(message.chat).emit("messageReceived", message);
    });

    socket.on("disconnect", async () => {
      for (let userId in onlineUsers) {
        if (onlineUsers[userId] === socket.id) {
          await User.findByIdAndUpdate(userId, { online: false });
          io.emit("userOffline", userId);
          delete onlineUsers[userId];
        }
      }
    });
  });
};

module.exports = initSocket;