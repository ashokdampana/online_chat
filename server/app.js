const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')

const authRoutes = require('./routes/authRoutes');
// const chatRoutes = require('./routes/chatRoutes');
const messageRoutes = require('./routes/messageRoutes');

const AppError = require('./utils/AppError');
const errorWare = require('./middlewares/errorWare')

const app = express()
app.use(helmet())
app.use(morgan('dev'))
app.use(cors()) 
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Backend is running' })
})

// routes
app.use('/api/auth', authRoutes);
// app.use('/api/chat', chatRoutes);
app.use('/api/message', messageRoutes);

// handle unknown routes (404)
app.use((req, res, next) => {
  throw new AppError('Not Found', 404);
});

// global error handler
app.use(errorWare);

module.exports = app;