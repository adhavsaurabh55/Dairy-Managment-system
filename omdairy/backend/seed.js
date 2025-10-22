const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');
const Sale = require('./models/Sale');
const Inventory = require('./models/Inventory');
const Customer = require('./models/Customer');
const MilkCollection = require('./models/MilkCollection');
const CattleFeeds = require('./models/CattleFeeds');
const Advance = require('./models/Advance');
const Invoice = require('./models/Invoice');
const HerdsInfo = require('./models/HerdsInfo');

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/omdairy', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected for seeding'))
  .catch(err => console.log(err));

const seedData = async () => {
  try {
    // Clear existing data
    await Product.deleteMany({});
    await Sale.deleteMany({});
    await Inventory.deleteMany({});
    await Customer.deleteMany({});
    await MilkCollection.deleteMany({});
    await CattleFeeds.deleteMany({});
    await Advance.deleteMany({});
    await Invoice.deleteMany({});
    await HerdsInfo.deleteMany({});

    // Sample Products
    const products = [
      { name: 'Milk', price: '50', quantity: '100' },
      { name: 'Cheese', price: '200', quantity: '50' },
      { name: 'Butter', price: '150', quantity: '30' },
    ];
    await Product.insertMany(products);

    // Sample Sales
    const sales = [
      { product: 'Milk', quantity: '10', price: '500', date: '2023-10-01' },
      { product: 'Cheese', quantity: '5', price: '1000', date: '2023-10-02' },
    ];
    await Sale.insertMany(sales);

    // Sample Inventory
    const inventories = [
      { item: 'Milk Bottles', quantity: '200', supplier: 'Supplier A' },
      { item: 'Cheese Packs', quantity: '100', supplier: 'Supplier B' },
    ];
    await Inventory.insertMany(inventories);

    // Sample Customers
    const customers = [
      { name: 'John Doe', contact: '1234567890', address: 'Address 1' },
      { name: 'Jane Smith', contact: '0987654321', address: 'Address 2' },
    ];
    await Customer.insertMany(customers);

    // Sample Milk Collection
    const milkCollections = [
      { farmer: 'Farmer A', quantity: 20, date: '2023-10-01', fat: 4.5, snf: 8.8, ratePerLiter: 40, totalAmount: 800 },
      { farmer: 'Farmer B', quantity: 25, date: '2023-10-02', fat: 4.2, snf: 8.6, ratePerLiter: 35, totalAmount: 875 },
    ];
    await MilkCollection.insertMany(milkCollections);

    // Sample Cattle Feeds
    const cattleFeeds = [
      { type: 'Hay', quantity: '100', supplier: 'Feed Supplier A', date: '2023-10-01' },
      { type: 'Grain', quantity: '150', supplier: 'Feed Supplier B', date: '2023-10-02' },
    ];
    await CattleFeeds.insertMany(cattleFeeds);

    // Sample Advances
    const advances = [
      { farmer: 'Farmer A', amount: '500', date: '2023-10-01', status: 'Paid' },
      { farmer: 'Farmer B', amount: '300', date: '2023-10-02', status: 'Pending' },
    ];
    await Advance.insertMany(advances);

    // Sample Invoices
    const invoices = [
      { customer: 'Store A', amount: '200', date: '2023-10-01', status: 'Paid' },
      { customer: 'Store B', amount: '150', date: '2023-10-02', status: 'Pending' },
    ];
    await Invoice.insertMany(invoices);

    // Sample Herds Info
    const herds = [
      { name: 'Herd A', count: 50, breed: 'Holstein', health: 'Good' },
      { name: 'Herd B', count: 40, breed: 'Jersey', health: 'Excellent' },
    ];
    await HerdsInfo.insertMany(herds);

    console.log('Sample data seeded successfully');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
