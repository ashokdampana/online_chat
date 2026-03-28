const socketIO = require('socket.io')
const socketAuth = require('../middlewares/socketAuth.js')
const { userOnline, userDisconnect, sendMessage, typing, stopTyping } = require('../controllers/chatController.js')

const initSocket = (server) => {
    const io = socketIO(server, {
        cors: {
            origin: 'http://localhost:5173',
            methods: ['GET', 'POST'],
            credentials: true,
        }
    })
    io.use(socketAuth);

    io.on('connection', (socket) => {
        const userId = socket.user.id;
        console.log('New User Connected: ', userId);

        // User comes online
        userOnline(socket, userId, io);
        socket.emit('welcome', 'Welcome to Chat App');
        io.emit('user_online', userId);

        // Handle new message
        socket.on('send_message', (data) => {
            sendMessage(data, socket, io);
        });

        // Handle typing
        socket.on('typing', (data) => {
            typing(data, io);
        });

        socket.on('stop_typing', (data) => {
            stopTyping(data, io);
        });

        // User disconnects
        socket.on('disconnect', () => {
            console.log('User disconnected: ', userId);
            userDisconnect(socket, io);
            io.emit('user_offline', userId);
        });
    });

    return io;
}

module.exports = initSocket;
