const { readJson } = require('../utils/fileUtils');
const { SCHEDULE_FILE } = require('../config/paths');

async function getSchedule(req, res) {
  try {
    const schedule = await readJson(SCHEDULE_FILE);
    res.json(schedule);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to read schedule' });
  }
}

module.exports = { getSchedule };
