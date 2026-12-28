import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: [true, 'Roll number is required'], unique: true, trim: true },
    name: { type: String, required: [true, 'Name is required'], trim: true },
    age: { type: Number, required: [true, 'Age is required'], min: 15, max: 100 },
    branch: { type: String, required: [true, 'Branch is required'], trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Student', studentSchema);
