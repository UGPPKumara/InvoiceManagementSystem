const Invoice = require('../models/Invoice');
const InvoiceItem = require('../models/InvoiceItem');
const Client = require('../models/Client');

exports.createInvoice = async (req, res) => {
    try {
        const { clientId, items, dueDate } = req.body;
        const companyId = req.user.companyId;

        // 1. Calculate Total
        let totalAmount = 0;
        items.forEach(item => {
            totalAmount += item.price * item.quantity;
        });

        // 2. Generate simple Invoice Number (e.g., INV-TIMESTAMP)
        const invoiceNumber = 'INV-' + Date.now();

        // 3. Create Invoice Record
        const newInvoice = await Invoice.create({
            invoiceNumber,
            totalAmount,
            dueDate,
            status: 'Pending',
            companyId,
            clientId
        });

        // 4. Create Invoice Items
        const invoiceItems = items.map(item => ({
            ...item,
            invoiceId: newInvoice.id
        }));
        await InvoiceItem.bulkCreate(invoiceItems);

        res.status(201).json({ message: 'Invoice Created', invoice: newInvoice });

    } catch (error) {
        res.status(500).json({ message: 'Error creating invoice', error: error.message });
    }
};

exports.getInvoices = async (req, res) => {
    try {
        const invoices = await Invoice.findAll({
            where: { companyId: req.user.companyId },
            include: [Client, InvoiceItem] // Fetch client name and items too
        });
        res.json(invoices);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching invoices' });
    }
};