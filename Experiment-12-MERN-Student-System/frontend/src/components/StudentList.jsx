export default function StudentList({ students, loading, onDelete }) {
  if (loading) {
    return <p className="muted">Loading student records...</p>;
  }

  if (students.length === 0) {
    return <p className="muted">No students found. Add a student using the form above.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="student-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Age</th>
            <th>Branch</th>
            <th style={{ textAlign: 'right' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td><span className="pill">{s.rollNo}</span></td>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.branch}</td>
              <td style={{ textAlign: 'right' }}>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => onDelete(s._id, s.name)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
