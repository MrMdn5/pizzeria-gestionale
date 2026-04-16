const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { printOrder } = require('../printers/printOrder');

// POST /api/print/order — ristampa comanda
router.post('/order', authenticate, async (req, res) => {
  try {
    await printOrder(req.body.order);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
