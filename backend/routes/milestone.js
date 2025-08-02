const express = require('express');
const { getAllMilestones, addMilestone } = require('../controllers/milestoneController');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

router.get('/:projectId', authenticateToken, getAllMilestones);
router.post('/:projectId', authenticateToken, addMilestone);

module.exports = router;