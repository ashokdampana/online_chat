
const socketIO = require('socket.io')
// const cors = require('cors')
const socketAuth = require('../middlewares/socketAuth.js')

const initSocket = (server) =>{
    const io = socketIO(server, {
        cors: {
            origin: 'http://localhost:5173',
            methods: ['GET', 'POST'],
            credentials: true,
        }
    })
    io.use( socketAuth);

    io.on('connection', (socket) => {
        console.log('New User Connected: ', socket.user.id);

        socket.emit('welcome', 'Welcome User');

        socket.on('disconnect', () => {
            console.log('User disconnected: ', socket.user.id);
        })
    })
}


module.exports = initSocket;
