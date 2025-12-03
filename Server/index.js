const express = require('express');
const cors = require('cors');
const { connectDB, sequelize } = require('./config/db');

// Add these lines in index.js
const User = require('./models/User');
const Company = require('./models/Company');
const ServicePackage = require('./models/ServicePackage');

const authRoutes = require('./routes/authRoutes');
const companyRoutes = require('./routes/companyRoutes');
const packageRoutes = require('./routes/packageRoutes');
const Client = require('./models/Client');
const Invoice = require('./models/Invoice');
const InvoiceItem = require('./models/InvoiceItem');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
    res.send('Invoice SaaS API is running...');
});

// ... middleware setup

app.use('/api/auth', authRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/invoices', invoiceRoutes);

// Start Server and Sync DB
app.listen(PORT, async () => {
    console.log(`🚀 Server running on port ${PORT}`);
    await connectDB();
    
    // This will automatically create tables based on your models later
    // force: false ensures we don't delete data on restart
    await sequelize.sync({ force: false }); 
});