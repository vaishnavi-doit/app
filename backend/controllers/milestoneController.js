const { getMilestones, createMilestone } = require('../models/Milestone');

const getAllMilestones = async (req, res) => {
  try {
    const milestones = await getMilestones(req.params.projectId);
    res.json(milestones);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const addMilestone = async (req, res) => {
  const { name } = req.body;
  try {
    const milestone = await createMilestone(name, req.params.projectId);
    res.status(201).json(milestone);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllMilestones, addMilestone };