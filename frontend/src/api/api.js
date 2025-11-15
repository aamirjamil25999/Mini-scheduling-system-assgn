const BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000';

export async function fetchEmployees() {
  const res = await fetch(`${BASE}/employees`); return res.json();
}
export async function fetchJobs() {
  const res = await fetch(`${BASE}/jobs`); return res.json();
}
export async function fetchSchedule() {
  const res = await fetch(`${BASE}/schedule`); return res.json();
}
export async function createAssign(employeeId, jobId) {
  const res = await fetch(`${BASE}/assign`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ employeeId, jobId })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to assign');
  }
  return res.json();
}
export async function deleteAssign(id) {
  const res = await fetch(`${BASE}/assign/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to delete');
  }
  return res.json();
}
