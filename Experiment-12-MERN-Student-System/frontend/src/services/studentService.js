const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/$/, '');

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data;
}

export async function fetchStudents() {
  const res = await fetch(`${API_BASE_URL}/api/students`);
  return handleResponse(res);
}

export async function createStudent(student) {
  const res = await fetch(`${API_BASE_URL}/api/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  });
  return handleResponse(res);
}

export async function updateStudent(id, updates) {
  const res = await fetch(`${API_BASE_URL}/api/students/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return handleResponse(res);
}

export async function deleteStudent(id) {
  const res = await fetch(`${API_BASE_URL}/api/students/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(res);
}
