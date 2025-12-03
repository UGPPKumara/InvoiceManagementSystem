const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Company = require('./Company');
const Client = require('./Client');

const Invoice = sequelize.define('Invoice', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    invoiceNumber: { type: DataTypes.STRING, allowNull: false },
    totalAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    status: { type: DataTypes.ENUM('Pending', 'Paid', 'Overdue'), defaultValue: 'Pending' },
    dueDate: { type: DataTypes.DATEONLY }
});

// Relationships
Invoice.belongsTo(Company, { foreignKey: 'companyId', allowNull: false }); // Who sent it?
Invoice.belongsTo(Client, { foreignKey: 'clientId', allowNull: false });   // Who is it for?

module.exports = Invoice;