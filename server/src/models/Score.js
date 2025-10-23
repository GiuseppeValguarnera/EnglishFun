import mongoose from 'mongoose';

const scoreSchema = new mongoose.Schema({
  user: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
  level: { type: String, enum: ['Beginner','Intermediate','Advanced'], required: true },
  correct: { type: Number, required: true },
  total: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model('Score', scoreSchema);
