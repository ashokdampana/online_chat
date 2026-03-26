
const http = require('http');
const config = require('./configs/config');
const connectDB = require('./configs/db');
const app = require('./app');
const initSocket = require('./configs/socketServer')

const PORT = config.PORT;
const server = http.createServer(app);
initSocket(server);

async function startServer() {
  await connectDB();
  server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
