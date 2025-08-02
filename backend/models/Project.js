const pool = require('../db');

const getProjects = async (userId) => {
  const result = await pool.query(\`
    SELECT p.*, COUNT(m.id) AS milestone_count
    FROM projects p
    LEFT JOIN milestones m ON m.project_id = p.id
    WHERE p.user_id = $1
    GROUP BY p.id
  \`, [userId]);
  return result.rows;
};

const createProject = async (name, userId) => {
  const result = await pool.query(
    'INSERT INTO projects (name, user_id) VALUES ($1, $2) RETURNING *',
    [name, userId]
  );
  return result.rows[0];
};

module.exports = { getProjects, createProject };