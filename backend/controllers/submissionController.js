const { getSubmissions, createSubmission } = require('../models/Submission');

const getAllSubmissions = async (req, res) => {
  try {
    const submissions = await getSubmissions(req.params.milestoneId);
    res.json(submissions);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const addSubmission = async (req, res) => {
  const { title } = req.body;
  try {
    const submission = await createSubmission(title, req.params.milestoneId);
    res.status(201).json(submission);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllSubmissions, addSubmission };