const express = require('express');
const assignmentController = require('../controllers/assignmentController');

const router = express.Router();
router.get('/', assignmentController.getAssignments);
router.post('/', assignmentController.createAssignment);
router.put('/:id/return', assignmentController.returnAssignment);
router.put('/:id/acknowledge', assignmentController.acknowledgeAssignment);

module.exports = router;
