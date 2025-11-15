const { readJson, writeJson } = require('../utils/fileUtils');
const { EMP_FILE, JOB_FILE, SCHEDULE_FILE } = require('../config/paths');
const { hhmmToMinutes, timesOverlap } = require('../utils/timeUtils');

async function createAssignment(req, res) {
  try {
    const { employeeId, jobId } = req.body;
    if (!employeeId || !jobId) return res.status(400).json({ error: 'employeeId and jobId required' });

    const [employees, jobs, schedule] = await Promise.all([
      readJson(EMP_FILE), readJson(JOB_FILE), readJson(SCHEDULE_FILE)
    ]);

    const employee = employees.find(e => e.id === employeeId);
    if (!employee) return res.status(404).json({ error: 'Employee not found' });
    if (!employee.availability) return res.status(400).json({ error: 'Employee is unavailable' });

    const job = jobs.find(j => j.id === jobId);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    const jobStart = hhmmToMinutes(job.startTime);
    const jobEnd = hhmmToMinutes(job.endTime);

    // No double booking & no overlapping windows for this employee
    for (const s of schedule) {
      if (s.employeeId === employeeId) {
        const existingJob = jobs.find(j => j.id === s.jobId);
        if (!existingJob) continue;
        const exStart = hhmmToMinutes(existingJob.startTime);
        const exEnd = hhmmToMinutes(existingJob.endTime);
        if (timesOverlap(jobStart, jobEnd, exStart, exEnd)) {
          return res.status(400).json({ error: 'Assignment conflicts with existing assignment for this employee (overlap/double booking)' });
        }
      }
    }

    // create schedule entry
    const newEntry = { id: 's' + Date.now(), employeeId, jobId, createdAt: new Date().toISOString() };
    schedule.push(newEntry);
    await writeJson(SCHEDULE_FILE, schedule);
    res.status(201).json(newEntry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create assignment' });
  }
}

async function deleteAssignment(req, res) {
  try {
    const id = req.params.id;
    const schedule = await readJson(SCHEDULE_FILE);
    const idx = schedule.findIndex(s => s.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Assignment not found' });
    const removed = schedule.splice(idx, 1)[0];
    await writeJson(SCHEDULE_FILE, schedule);
    res.json(removed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete assignment' });
  }
}

module.exports = { createAssignment, deleteAssignment };
