const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')

const authRoutes = require('./routes/authRoutes.js');
const chatRoutes = require('./routes/chatRoutes.js');

const AppError = require('./utils/AppError');
const errorWare = require('./middlewares/errorWare')

const app = express()
app.use(helmet())
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(morgan('dev'))
app.use(express.json())

app.get('/api', (req, res) => {
  res.status(200).json({ message: 'Backend is running' })
})

app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

// handle unknown routes (404)
app.use((req, res, next) => {
  throw new AppError('Not Found', 404);
});

// global error handler
app.use(errorWare);

module.exports = app;