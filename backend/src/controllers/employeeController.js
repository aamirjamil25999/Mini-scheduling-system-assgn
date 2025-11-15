const { readJson } = require('../utils/fileUtils');
const { EMP_FILE } = require('../config/paths');

async function getEmployees(req, res) {
  try {
    const employees = await readJson(EMP_FILE);
    res.json(employees);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to read employees' });
  }
}

module.exports = { getEmployees };
