const express = require('express');
const { getAllProjects, addProject } = require('../controllers/projectController');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

router.get('/', authenticateToken, getAllProjects);
router.post('/', authenticateToken, addProject);

module.exports = router;