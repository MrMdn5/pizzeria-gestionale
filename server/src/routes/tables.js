const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticate } = require('../middleware/auth');

const prisma = new PrismaClient();

// GET /api/tables
router.get('/', authenticate, async (req, res) => {
  try {
    const tables = await prisma.table.findMany({
      where: { active: true },
      include: {
        orders: {
          where: { status: { in: ['OPEN', 'PAYING'] } },
          include: {
            exits: { include: { items: { include: { product: true } } } },
            user: { select: { name: true } }
          }
        }
      },
      orderBy: { number: 'asc' }
    });
    res.json(tables);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/tables/:id/status
router.put('/:id/status', authenticate, async (req, res) => {
  const { status } = req.body;
  try {
    const table = await prisma.table.update({
      where: { id: req.params.id },
      data: { status }
    });
    req.io.emit('table:changed', table);
    res.json(table);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/tables/:id/position
router.put('/:id/position', authenticate, async (req, res) => {
  const { posX, posY } = req.body;
  try {
    const table = await prisma.table.update({
      where: { id: req.params.id },
      data: { posX, posY }
    });
    res.json(table);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
