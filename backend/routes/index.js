const express = require('express');
const authRoutes = require('./authRoutes');
const statsRoutes = require('./statsRoutes');
const assetRoutes = require('./assetRoutes');
const employeeRoutes = require('./employeeRoutes');
const assignmentRoutes = require('./assignmentRoutes');
const maintenanceRoutes = require('./maintenanceRoutes');
const licenseRoutes = require('./licenseRoutes');
const vendorRoutes = require('./vendorRoutes');
const locationRoutes = require('./locationRoutes');
const assetController = require('../controllers/assetController');
const systemController = require('../controllers/systemController');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/stats', statsRoutes);
router.use('/assets', assetRoutes);
router.use('/employees', employeeRoutes);
router.use('/assignments', assignmentRoutes);
router.use('/maintenance', maintenanceRoutes);
router.use('/licenses', licenseRoutes);
router.use('/vendors', vendorRoutes);
router.use('/locations', locationRoutes);
router.get('/data-quality', assetController.getDataQuality);
router.get('/activity', systemController.getActivity);
router.post('/reset', systemController.resetDemo);

module.exports = router;
