const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const initSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    console.log(`Client connesso: ${socket.id}`);

    // Attach io to all requests via middleware
    socket.on('disconnect', () => {
      console.log(`Client disconnesso: ${socket.id}`);
    });

    // Aggiorna stato uscita
    socket.on('exit:status', async ({ exitId, status }) => {
      try {
        const exit = await prisma.exit.update({
          where: { id: exitId },
          data: { status }
        });
        io.emit('exit:updated', exit);
      } catch (err) {
        socket.emit('error', { message: err.message });
      }
    });

    // Richiesta conto
    socket.on('payment:request', ({ tableId, tableNumber }) => {
      io.emit('notification:new', {
        type: 'PAYMENT_REQUEST',
        message: `Conto richiesto al tavolo ${tableNumber}`,
        tableId,
        timestamp: new Date().toISOString()
      });
    });

    // Notifica tavolo da riordinare
    socket.on('table:clean', ({ tableId, tableNumber }) => {
      io.emit('notification:new', {
        type: 'TABLE_CLEAN',
        message: `Tavolo ${tableNumber} da riordinare`,
        tableId,
        timestamp: new Date().toISOString()
      });
    });
  });
};

module.exports = { initSocketHandlers };
