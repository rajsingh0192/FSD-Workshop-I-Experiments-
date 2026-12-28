import { useEffect, useState } from 'react';
import StudentForm from './components/StudentForm.jsx';
import StudentList from './components/StudentList.jsx';
import {
  fetchStudents,
  createStudent,
  deleteStudent,
} from './services/studentService.js';

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const loadStudents = async () => {
    try {
      setLoading(true);
      const data = await fetchStudents();
      setStudents(data);
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleAdd = async (studentData) => {
    try {
      setSubmitting(true);
      setStatus({ type: '', text: '' });
      await createStudent(studentData);
      setStatus({ type: 'success', text: 'Student added successfully.' });
      await loadStudents();
      return true;
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    try {
      setStatus({ type: '', text: '' });
      await deleteStudent(id);
      setStatus({ type: 'success', text: `Deleted student: ${name}` });
      await loadStudents();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  return (
    <div className="page">
      <header className="header">
        <div>
          <span className="eyebrow">ABES Engineering College · FSD Workshop-I (25VA351)</span>
          <h1>Student Management System</h1>
          <p className="subtitle">MERN Stack — React, Express, MongoDB &amp; Docker</p>
        </div>
        <div className="stat-card">
          <span className="stat-value">{students.length}</span>
          <span className="stat-label">Students</span>
        </div>
      </header>

      <section className="card">
        <h2>Add Student</h2>
        <StudentForm onAdd={handleAdd} submitting={submitting} />
        {status.text && (
          <div className={`alert ${status.type === 'error' ? 'alert-error' : 'alert-success'}`}>
            {status.text}
          </div>
        )}
      </section>

      <section className="card">
        <div className="card-header">
          <h2>Enrolled Students</h2>
          <button type="button" className="btn-secondary" onClick={loadStudents}>
            Refresh
          </button>
        </div>
        <StudentList students={students} loading={loading} onDelete={handleDelete} />
      </section>
    </div>
  );
}
