const { readJson } = require('../utils/fileUtils');
const { JOB_FILE } = require('../config/paths');

async function getJobs(req, res) {
  try {
    const jobs = await readJson(JOB_FILE);
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to read jobs' });
  }
}

module.exports = { getJobs };
