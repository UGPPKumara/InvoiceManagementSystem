const ServicePackage = require('../models/ServicePackage');

exports.createPackage = async (req, res) => {
    try {
        const { category, packageName, price, features } = req.body;
        const companyId = req.user.companyId; // Get from JWT token (Secure)

        const newPackage = await ServicePackage.create({
            category,
            packageName,
            price,
            features,
            companyId
        });

        res.status(201).json(newPackage);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.getPackages = async (req, res) => {
    try {
        const companyId = req.user.companyId; // Ensure they only see THEIR data
        const packages = await ServicePackage.findAll({ where: { companyId } });
        res.json(packages);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.deletePackage = async (req, res) => {
    try {
        const { id } = req.params;
        const companyId = req.user.companyId;

        // Ensure we only delete if it belongs to this company
        const deleted = await ServicePackage.destroy({ 
            where: { id, companyId } 
        });

        if (!deleted) return res.status(404).json({ message: 'Package not found or unauthorized' });
        
        res.json({ message: 'Package deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};