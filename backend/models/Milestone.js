const pool = require('../db');

const getMilestones = async (projectId) => {
  const result = await pool.query(\`
    SELECT m.*, COUNT(s.id) AS submission_count
    FROM milestones m
    LEFT JOIN submissions s ON s.milestone_id = m.id
    WHERE m.project_id = $1
    GROUP BY m.id
  \`, [projectId]);
  return result.rows;
};

const createMilestone = async (name, projectId) => {
  const result = await pool.query(
    'INSERT INTO milestones (name, project_id) VALUES ($1, $2) RETURNING *',
    [name, projectId]
  );
  return result.rows[0];
};

module.exports = { getMilestones, createMilestone };