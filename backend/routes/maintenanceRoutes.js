const express = require('express');
const maintenanceController = require('../controllers/maintenanceController');

const router = express.Router();
router.get('/', maintenanceController.getTickets);
router.post('/', maintenanceController.createTicket);
router.put('/:id', maintenanceController.updateTicket);

module.exports = router;
