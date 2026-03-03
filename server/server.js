
// database connector
const connectDB = require('./configs/db');
const app = require('./app');
const http = require('http');
const config = require('./configs/config');

const intiSocket = require('./configs/socket');
const PORT = config.PORT;

const server = http.createServer(app);
intiSocket(server);

async function startServer() {
  await connectDB();
  server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
