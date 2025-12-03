const express = require('express');
const router = express.Router();
const packageController = require('../controllers/packageController');
const authMiddleware = require('../middleware/authMiddleware');

// Protect all routes with middleware
router.post('/', authMiddleware, packageController.createPackage);
router.get('/', authMiddleware, packageController.getPackages);
router.delete('/:id', authMiddleware, packageController.deletePackage);

module.exports = router;