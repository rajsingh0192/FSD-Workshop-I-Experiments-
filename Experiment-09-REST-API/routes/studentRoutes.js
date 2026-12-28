import { Router } from 'express';
import mongoose from 'mongoose';
import Student from '../models/Student.js';

const router = Router();

// POST /students - Create a new student
router.post('/', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Student with this rollNo already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    console.error('POST /students error:', err);
    return res.status(500).json({ error: 'Failed to create student' });
  }
});

// GET /students - Retrieve all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(students);
  } catch (err) {
    console.error('GET /students error:', err);
    return res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// PUT /students/:id - Update a student by ID
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid student ID format' });
  }
  try {
    const updated = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json(updated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Duplicate rollNo is not allowed' });
    }
    console.error('PUT /students/:id error:', err);
    return res.status(500).json({ error: 'Failed to update student' });
  }
});

// DELETE /students/:id - Delete a student by ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid student ID format' });
  }
  try {
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json({ message: 'Student deleted' });
  } catch (err) {
    console.error('DELETE /students/:id error:', err);
    return res.status(500).json({ error: 'Failed to delete student' });
  }
});

export default router;
