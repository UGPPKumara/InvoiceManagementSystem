const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Invoice = require('./Invoice');

const InvoiceItem = sequelize.define('InvoiceItem', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    description: { type: DataTypes.STRING, allowNull: false },
    quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
});

// Link items to the Invoice
InvoiceItem.belongsTo(Invoice, { foreignKey: 'invoiceId', allowNull: false });
Invoice.hasMany(InvoiceItem, { foreignKey: 'invoiceId' });

module.exports = InvoiceItem;