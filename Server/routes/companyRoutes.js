const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');
const authMiddleware = require('../middleware/authMiddleware');

// Only Super Admin should be able to do this (we can add role checks later)
router.post('/create', authMiddleware, companyController.createCompany);
router.get('/', authMiddleware, companyController.getAllCompanies);

module.exports = router;