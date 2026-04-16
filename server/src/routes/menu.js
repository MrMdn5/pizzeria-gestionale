const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticate } = require('../middleware/auth');

const prisma = new PrismaClient();

router.get('/categories', authenticate, async (req, res) => {
  const cats = await prisma.category.findMany({
    where: { active: true },
    include: { products: { where: { available: true } } },
    orderBy: { sortOrder: 'asc' }
  });
  res.json(cats);
});

router.get('/products', authenticate, async (req, res) => {
  const { department, category } = req.query;
  const products = await prisma.product.findMany({
    where: {
      available: true,
      ...(department && { department }),
      ...(category && { categoryId: category })
    },
    include: { category: true }
  });
  res.json(products);
});

module.exports = router;
