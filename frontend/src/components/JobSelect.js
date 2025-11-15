import React from 'react';

export default function JobSelect({ jobs = [], onSelect }) {
  return (
    <div className="box right">
      <h3>Job</h3>
      <label>Choose Job</label>
      <select onChange={e => onSelect(e.target.value)}>
        <option value="">-- Select Job --</option>
        {jobs.map(j => (
          <option key={j.id} value={j.id}>{j.name} — {j.startTime} to {j.endTime}</option>
        ))}
      </select>
    </div>
  );
}
