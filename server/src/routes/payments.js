const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticate } = require('../middleware/auth');

const prisma = new PrismaClient();

// POST /api/payments
router.post('/', authenticate, async (req, res) => {
  const { orderId, method, amount, change, discount, notes } = req.body;
  try {
    const payment = await prisma.payment.create({
      data: { orderId, method, amount, change: change || 0, discount: discount || 0, notes }
    });

    const order = await prisma.order.update({
      where: { id: orderId },
      data: { status: 'PAID' },
      include: { table: true }
    });

    if (order.tableId) {
      await prisma.table.update({
        where: { id: order.tableId },
        data: { status: 'TO_CLEAN' }
      });
      req.io.emit('table:changed', { id: order.tableId, status: 'TO_CLEAN' });
    }

    req.io.emit('order:updated', { ...order, status: 'PAID' });
    res.status(201).json(payment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
