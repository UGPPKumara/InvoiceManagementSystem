const Client = require('../models/Client');

exports.addClient = async (req, res) => {
    try {
        const { name, email, address, phone } = req.body;
        const companyId = req.user.companyId; 

        const client = await Client.create({ name, email, address, phone, companyId });
        res.status(201).json(client);
    } catch (error) {
        res.status(500).json({ message: 'Error adding client', error: error.message });
    }
};

exports.getClients = async (req, res) => {
    try {
        const clients = await Client.findAll({ where: { companyId: req.user.companyId } });
        res.json(clients);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching clients' });
    }
};