const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticate } = require('../middleware/auth');
const { printOrder } = require('../printers/printOrder');

const prisma = new PrismaClient();

// POST /api/orders — nuovo ordine
router.post('/', authenticate, async (req, res) => {
  const { tableId, type, covers, exits, customerName, customerPhone, address, notes } = req.body;
  try {
    const order = await prisma.order.create({
      data: {
        type: type || 'TABLE',
        tableId,
        userId: req.user.id,
        covers,
        customerName,
        customerPhone,
        address,
        notes,
        exits: {
          create: exits.map((exit) => ({
            number: exit.number,
            items: {
              create: exit.items.map((item) => ({
                productId: item.productId,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
                notes: item.notes,
                removals: item.removals || [],
                additions: item.additions || []
              }))
            }
          }))
        }
      },
      include: { exits: { include: { items: { include: { product: true } } } } }
    });

    if (tableId) {
      await prisma.table.update({ where: { id: tableId }, data: { status: 'OCCUPIED' } });
    }

    // Calcola totale
    let total = 0;
    order.exits.forEach(e => e.items.forEach(i => { total += i.unitPrice * i.quantity; }));
    await prisma.order.update({ where: { id: order.id }, data: { totalAmount: total } });

    req.io.emit('order:updated', order);
    req.io.emit('table:changed', { id: tableId, status: 'OCCUPIED' });

    // Stampa reparti
    await printOrder(order);

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/orders/:id/exit/:exitId/status
router.put('/:id/exit/:exitId/status', authenticate, async (req, res) => {
  const { status } = req.body;
  try {
    const exit = await prisma.exit.update({
      where: { id: req.params.exitId },
      data: { status }
    });
    req.io.emit('exit:updated', exit);
    res.json(exit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
