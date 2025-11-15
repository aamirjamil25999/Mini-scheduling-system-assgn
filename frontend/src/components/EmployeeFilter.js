import React, { useMemo } from 'react';

export default function EmployeeFilter({ employees = [], onSelect, filters, setFilters }) {
  const roles = ['All', ...Array.from(new Set(employees.map(e => e.role)))];

  const filteredEmployees = useMemo(() => {
    const searchTerm = (filters.search || '').toLowerCase().trim();
    return employees
      .filter(e => e && e.name)
      .filter(e => (filters.role === 'All' ? true : e.role === filters.role))
      .filter(e => (filters.onlyAvailable ? e.availability === true : true))
      .filter(e => e.name.toLowerCase().trim().includes(searchTerm));
  }, [employees, filters]);

  return (
    <div className="box left">
      <h3>Employee</h3>

      {/* search */}
      <input
        placeholder="Search by name"
        value={filters.search}
        onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
      />

      {/* role */}
      <label style={{ display: 'block', marginTop: 8 }}>Role</label>
      <select
        value={filters.role}
        onChange={e => setFilters(f => ({ ...f, role: e.target.value }))}
      >
        {roles.map(r => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>

      {/* availability */}
      <label style={{ display: 'block', marginTop: 8 }}>
        <input
          type="checkbox"
          checked={filters.onlyAvailable}
          onChange={e => setFilters(f => ({ ...f, onlyAvailable: e.target.checked }))}
        />
        &nbsp;Only available
      </label>

      {/* select employee */}
      <label style={{ display: 'block', marginTop: 12 }}>Select Employee</label>
      <select
        onChange={e => {
          const selected = employees.find(x => x.id === e.target.value);
          onSelect(selected || null); 
        }}
      >
        <option value="">-- Select Employee --</option>

        {filteredEmployees.map(e => (
          <option key={e.id} value={e.id}>
            {e.name} — {e.role} — {e.availability ? 'Available' : 'Unavailable'}
          </option>
        ))}
      </select>
    </div>
  );
}
