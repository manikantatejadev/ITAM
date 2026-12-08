const express = require('express');
const locationController = require('../controllers/locationController');

const router = express.Router();
router.get('/', locationController.getLocations);
router.post('/', locationController.createLocation);
router.put('/:id', locationController.updateLocation);
router.delete('/:id', locationController.deleteLocation);

module.exports = router;
