
const jwt = require('jsonwebtoken')
const AppError = require('../utils/AppError')
const config = require('../configs/config')

const socketAuth  = (socket, next) => {
    const token = socket.handshake.auth?.token || 
        socket.handshake.headers?.authorization?.split(' ')[1];
    
    if ( !token) {
       return next(new AppError('Invalid User', 401));
    }
    try {
        const decoded = jwt.verify(token, config.JWT_SECRET);
        socket.user = decoded;
        next();
    } catch (error) {
        next(new AppError('Invalid User', 401))
    }
}

module.exports = socketAuth;
