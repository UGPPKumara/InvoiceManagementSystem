const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Company = require('./Company');

const ServicePackage = sequelize.define('ServicePackage', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    category: {
        type: DataTypes.ENUM('WordPress', 'MobileApps', 'Websites', 'UIUX'), // Matches your sidebar
        allowNull: false
    },
    packageName: {
        type: DataTypes.STRING, // e.g., "Gold Package"
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    features: {
        type: DataTypes.TEXT, // Store features as JSON string or text
    }
});

// Multi-tenancy: A package belongs to a specific company. 
// Company A cannot see Company B's packages.
ServicePackage.belongsTo(Company, { foreignKey: 'companyId', allowNull: false });
Company.hasMany(ServicePackage, { foreignKey: 'companyId' });

module.exports = ServicePackage;