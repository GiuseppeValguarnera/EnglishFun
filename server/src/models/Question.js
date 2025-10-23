import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true },
  options: { type: [String], validate: v => v.length === 3 },
  correctIndex: { type: Number, min: 0, max: 2, required: true },
  level: { type: String, enum: ['Beginner','Intermediate','Advanced'], required: true }
}, { timestamps: true });

export default mongoose.model('Question', questionSchema);
