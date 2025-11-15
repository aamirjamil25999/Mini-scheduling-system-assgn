import React, { useEffect, useState } from 'react';
import { fetchEmployees, fetchJobs, fetchSchedule, createAssign, deleteAssign } from '../api/api';
import EmployeeFilter from '../components/EmployeeFilter';
import JobSelect from '../components/JobSelect';
import ScheduleTable from '../components/ScheduleTable';

export default function SchedulerPage() {
  const [employees, setEmployees] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [schedule, setSchedule] = useState([]);

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedJob, setSelectedJob] = useState('');

  const [filters, setFilters] = useState({ search: '', role: 'All', onlyAvailable: false });
  const [message, setMessage] = useState('');

  async function loadAll() {
    try {
      const [es, js, ss] = await Promise.all([fetchEmployees(), fetchJobs(), fetchSchedule()]);
      setEmployees(es); 
      setJobs(js); 
      setSchedule(ss);
    } catch (err) {
      console.error(err);
      setMessage('Failed to load data from backend');
    }
  }

  useEffect(() => { loadAll(); }, []);

  async function handleAssign() {
    setMessage('');

    if (!selectedEmployee || !selectedJob) {
      setMessage('Select employee and job');
      return;
    }

    try {
      await createAssign(selectedEmployee.id, selectedJob);   
      setMessage('Assigned successfully');

      setSelectedEmployee(null);
      setSelectedJob('');

      await loadAll();
    } catch (err) {
      setMessage(err.message || 'Failed to assign');
    }
  }

  async function handleDelete(id) {
    try {
      await deleteAssign(id);
      setMessage('Deleted successfully');
      await loadAll();
    } catch (err) {
      setMessage('Failed to delete');
    }
  }

  return (
    <>
      <div className="header">
        <EmployeeFilter 
          employees={employees} 
          onSelect={setSelectedEmployee} 
          filters={filters} 
          setFilters={setFilters} 
        />

        <JobSelect jobs={jobs} onSelect={setSelectedJob} />
      </div>

      {/* Selected info */}
      <div className="box" style={{display:'flex', gap:12, alignItems:'center', justifyContent:'space-between'}}>
        
        {/* EMP */}
        <div>
          <div style={{fontSize:12,color:'#9ca3af'}}>Selected Employee</div>
          <div style={{fontWeight:700}}>
            {selectedEmployee?.name || 'None'}
          </div>
        </div>

        {/* JOB */}
        <div>
          <div style={{fontSize:12,color:'#9ca3af'}}>Selected Job</div>
          <div style={{fontWeight:700}}>
            {selectedJob 
              ? jobs.find(j => j.id === selectedJob)?.name 
              : 'None'}
          </div>
        </div>

        {/* BUTTON */}
        <div style={{display:'flex', gap:8}}>
          <button onClick={handleAssign} className="btn-primary">Assign Employee</button>
        </div>
      </div>

      {message && (
        <div className="box message" style={{background:'transparent',border:'none',color:'#ffd6d6'}}>
          {message}
        </div>
      )}

      <ScheduleTable
        schedule={schedule}
        employees={employees}
        jobs={jobs}
        onDelete={handleDelete}
      />
    </>
  );
}
