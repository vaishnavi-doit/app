const { getProjects, createProject } = require('../models/Project');

const getAllProjects = async (req, res) => {
  try {
    const projects = await getProjects(req.user.id);
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const addProject = async (req, res) => {
  const { name } = req.body;
  try {
    const project = await createProject(name, req.user.id);
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllProjects, addProject };