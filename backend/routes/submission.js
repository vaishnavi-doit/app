const express = require('express');
const { getAllSubmissions, addSubmission } = require('../controllers/submissionController');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

router.get('/:milestoneId', authenticateToken, getAllSubmissions);
router.post('/:milestoneId', authenticateToken, addSubmission);

module.exports = router;