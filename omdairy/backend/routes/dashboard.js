const express = require('express');
const Product = require('../models/Product');
const Sale = require('../models/Sale');
const Inventory = require('../models/Inventory');
const Customer = require('../models/Customer');
const MilkCollection = require('../models/MilkCollection');
const CattleFeeds = require('../models/CattleFeeds');
const Advance = require('../models/Advance');
const Invoice = require('../models/Invoice');
const HerdsInfo = require('../models/HerdsInfo');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [productsCount, salesCount, inventoryCount, customersCount, milkCollectionsCount, cattleFeedsCount, advancesCount, invoicesCount, herdsCount] = await Promise.all([
      Product.countDocuments(),
      Sale.countDocuments(),
      Inventory.countDocuments(),
      Customer.countDocuments(),
      MilkCollection.countDocuments(),
      CattleFeeds.countDocuments(),
      Advance.countDocuments(),
      Invoice.countDocuments(),
      HerdsInfo.countDocuments(),
    ]);

    // Calculate total sales amount
    const sales = await Sale.find();
    const totalSales = sales.reduce((sum, sale) => sum + parseFloat(sale.total.replace('₹', '').replace(',', '')), 0);

    res.json({
      products: productsCount,
      sales: salesCount,
      inventory: inventoryCount,
      customers: customersCount,
      milkCollections: milkCollectionsCount,
      cattleFeeds: cattleFeedsCount,
      advances: advancesCount,
      invoices: invoicesCount,
      herds: herdsCount,
      totalSales: `₹${totalSales.toLocaleString()}`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
