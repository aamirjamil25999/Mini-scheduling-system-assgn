const path = require('path');
module.exports = {
  DATA_DIR: path.join(__dirname, '..', '..', 'data'),
  EMP_FILE: path.join(__dirname, '..', '..', 'data', 'employees.json'),
  JOB_FILE: path.join(__dirname, '..', '..', 'data', 'jobs.json'),
  SCHEDULE_FILE: path.join(__dirname, '..', '..', 'data', 'schedule.json')
};
