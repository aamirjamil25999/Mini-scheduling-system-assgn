import React from 'react';

export default function ScheduleTable({ schedule = [], employees = [], jobs = [], onDelete }) {
  function getEmp(id) { return employees.find(e => e.id === id) || { name: 'Unknown', role: '-' }; }
  function getJob(id) { return jobs.find(j => j.id === id) || { name: 'Unknown', startTime: '-', endTime: '-' }; }

  return (
    <div className="box table-wrap">
      <h3>Assigned Schedule</h3>
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Role</th>
            <th>Assigned Job</th>
            <th>Time Slot</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map(s => {
            const emp = getEmp(s.employeeId);
            const job = getJob(s.jobId);
            const initials = emp.name.split(' ').map(n=>n[0]).slice(0,2).join('');
            return (
              <tr key={s.id}>
                <td>
                  <div style={{display:'flex', gap:10, alignItems:'center'}}>
                    <div style={{width:40,height:40,borderRadius:999,background:'linear-gradient(90deg,#3b82f6,#06b6d4)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>{initials}</div>
                    <div>
                      <div style={{fontWeight:700}}>{emp.name}</div>
                      <div style={{fontSize:12,color:'#9ca3af'}}>{emp.id}</div>
                    </div>
                  </div>
                </td>
                <td>{emp.role}</td>
                <td>{job.name}</td>
                <td>{job.startTime} - {job.endTime}</td>
                <td><button className="delete-btn" onClick={() => onDelete(s.id)}>Delete</button></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
