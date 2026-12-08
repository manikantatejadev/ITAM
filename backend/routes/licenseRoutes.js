const express = require('express');
const licenseController = require('../controllers/licenseController');

const router = express.Router();
router.get('/', licenseController.getLicenses);
router.put('/:id', licenseController.updateLicense);

module.exports = router;
