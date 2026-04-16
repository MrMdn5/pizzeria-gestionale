require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const tableRoutes = require('./routes/tables');
const orderRoutes = require('./routes/orders');
const menuRoutes = require('./routes/menu');
const paymentRoutes = require('./routes/payments');
const printRoutes = require('./routes/print');
const { initSocketHandlers } = require('./sockets/handlers');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tables', tableRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/print', printRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Socket.IO
initSocketHandlers(io);

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`🍕 Server avviato su porta ${PORT}`);
});

module.exports = { io };
