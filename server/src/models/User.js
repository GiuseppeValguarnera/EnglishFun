import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true, trim: true },
  email:    { type: String, unique: true, required: true, trim: true },
  passwordHash: { type: String, required: true },
  scores: {
    total: { type: Number, default: 0 },
    Beginner: { type: Number, default: 0 },
    Intermediate: { type: Number, default: 0 },
    Advanced: { type: Number, default: 0 }
  }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
