const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/omdairy', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/sales', require('./routes/sales'));
app.use('/api/inventory', require('./routes/inventory'));
app.use('/api/customers', require('./routes/customers'));
app.use('/api/milkcollection', require('./routes/milkcollection'));
app.use('/api/cattlefeeds', require('./routes/cattlefeeds'));
app.use('/api/advance', require('./routes/advance'));
app.use('/api/invoice', require('./routes/invoice'));
app.use('/api/herdsinfo', require('./routes/herdsinfo'));
app.use('/api/dashboard', require('./routes/dashboard'));

app.get('/', (req, res) => res.send('OmDairy API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
