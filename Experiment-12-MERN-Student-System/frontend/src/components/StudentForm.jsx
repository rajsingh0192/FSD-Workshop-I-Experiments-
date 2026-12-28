import { useState } from 'react';

const initialForm = { rollNo: '', name: '', age: '', branch: 'ECE' };

export default function StudentForm({ onAdd, submitting }) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onAdd({
      rollNo: form.rollNo.trim(),
      name: form.name.trim(),
      age: Number(form.age),
      branch: form.branch.trim(),
    });
    if (ok) {
      setForm(initialForm);
    }
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="rollNo"
        placeholder="Roll No (e.g. CSE301)"
        value={form.rollNo}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="age"
        placeholder="Age"
        min="15"
        max="100"
        value={form.age}
        onChange={handleChange}
        required
      />
      <select name="branch" value={form.branch} onChange={handleChange} required>
        <option value="ECE">ECE</option>
        <option value="CSE">CSE</option>
        <option value="CSE-AIML">CSE-AIML</option>
        <option value="CSE-DS">CSE-DS</option>
        <option value="IT">IT</option>
        <option value="ELCE">ELCE</option>
      </select>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Student'}
      </button>
    </form>
  );
}
