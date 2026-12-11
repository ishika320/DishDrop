const express = require('express');
const foodPartnerController = require('../controllers/food-partner.controller');

const router = express.Router();

// Public store/profile page
router.get('/:id', foodPartnerController.getFoodPartnerById);

module.exports = router;