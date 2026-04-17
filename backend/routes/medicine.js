const express = require('express');
const router = express.Router();
const medicineController = require('../controllers/medicineController');

router.post('/analyze', medicineController.analyzeMedicine);

module.exports = router;
