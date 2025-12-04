const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Company = require('./Company');

const Client = sequelize.define('Client', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING },
    phone: { type: DataTypes.STRING },
    companyId: { type: DataTypes.INTEGER, allowNull: false }
});

// Link to Company
Client.belongsTo(Company, { foreignKey: 'companyId' });
Company.hasMany(Client, { foreignKey: 'companyId' });

module.exports = Client;