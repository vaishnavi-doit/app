const pool = require('../db');

const getSubmissions = async (milestoneId) => {
  const result = await pool.query('SELECT * FROM submissions WHERE milestone_id = $1', [milestoneId]);
  return result.rows;
};

const createSubmission = async (title, milestoneId) => {
  const result = await pool.query(
    'INSERT INTO submissions (title, milestone_id) VALUES ($1, $2) RETURNING *',
    [title, milestoneId]
  );
  return result.rows[0];
};

module.exports = { getSubmissions, createSubmission };