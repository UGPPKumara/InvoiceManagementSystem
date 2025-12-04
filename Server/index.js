const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs'); // Needed for seeding
const { connectDB, sequelize } = require('./config/db');

// Models
const User = require('./models/User');
const Company = require('./models/Company');
const ServicePackage = require('./models/ServicePackage');
const Client = require('./models/Client');
const Invoice = require('./models/Invoice');
const InvoiceItem = require('./models/InvoiceItem');

// Routes
const authRoutes = require('./routes/authRoutes');
const companyRoutes = require('./routes/companyRoutes');
const packageRoutes = require('./routes/packageRoutes');
const clientRoutes = require('./routes/clientRoutes');   // <--- FIXED: Added missing import
const invoiceRoutes = require('./routes/invoiceRoutes'); // <--- FIXED: Added missing import

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
    res.send('Invoice SaaS API is running...');
});

// API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/invoices', invoiceRoutes);

// --- AUTO-SEED SUPER ADMIN ---
const seedSuperAdmin = async () => {
    try {
        const adminExists = await User.findOne({ where: { role: 'super_admin' } });
        if (!adminExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);

            await User.create({
                name: 'Super Admin',
                email: 'admin@invoicehub.com',
                password: hashedPassword,
                role: 'super_admin',
                companyId: null
            });
            console.log('👑 Super Admin Created: admin@invoicehub.com / admin123');
        }
    } catch (error) {
        console.error('Seeding error:', error.message);
    }
};
// -----------------------------

// Start Server
app.listen(PORT, async () => {
    console.log(`🚀 Server running on port ${PORT}`);
    await connectDB();
    
    // Sync Database (Create tables if missing)
    await sequelize.sync({ force: false }); 
    
    // Run Seeder
    await seedSuperAdmin();
});