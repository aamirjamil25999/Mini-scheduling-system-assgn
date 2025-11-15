const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const employeeRoutes = require('./src/routes/employeeRoutes');
const jobRoutes = require('./src/routes/jobRoutes');
const scheduleRoutes = require('./src/routes/scheduleRoutes');
const assignController = require('./src/controllers/assignProxy'); // to support POST /assign and DELETE /assign/:id

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Public endpoints
app.use('/employees', employeeRoutes); // GET /employees
app.use('/jobs', jobRoutes);           // GET /jobs
app.use('/schedule', scheduleRoutes); // GET /schedule

// POST /assign and DELETE /assign/:id (assignment endpoints as required by assignment)
app.post('/assign', assignController.createAssignment);
app.delete('/assign/:id', assignController.deleteAssignment);

app.get('/', (req, res) => res.json({ ok: true, name: 'Mini Scheduling Backend (Professional)' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
