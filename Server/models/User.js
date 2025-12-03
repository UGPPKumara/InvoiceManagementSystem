const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Company = require('./Company');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM('super_admin', 'company_admin'),
        defaultValue: 'company_admin'
    }
});

// Relationships
// A User belongs to a Company (unless they are Super Admin)
User.belongsTo(Company, { foreignKey: 'companyId', allowNull: true });
Company.hasMany(User, { foreignKey: 'companyId' });

module.exports = User;