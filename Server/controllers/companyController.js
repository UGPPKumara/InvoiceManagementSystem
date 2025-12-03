const Company = require('../models/Company');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.createCompany = async (req, res) => {
    try {
        const { companyName, companyEmail, adminName, adminEmail, adminPassword } = req.body;

        // 1. Check if email already exists
        const existingUser = await User.findOne({ where: { email: adminEmail } });
        if (existingUser) {
            return res.status(400).json({ message: 'Admin email already exists' });
        }

        // 2. Create the Company
        const newCompany = await Company.create({
            name: companyName,
            email: companyEmail
        });

        // 3. Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(adminPassword, salt);

        // 4. Create the Admin User for this Company
        const newAdmin = await User.create({
            name: adminName,
            email: adminEmail,
            password: hashedPassword,
            role: 'company_admin',
            companyId: newCompany.id // Link user to the new company
        });

        res.status(201).json({ message: 'Company and Admin created successfully', company: newCompany });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.getAllCompanies = async (req, res) => {
    try {
        const companies = await Company.findAll({ include: User }); // Fetch companies and their users
        res.json(companies);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching companies' });
    }
};