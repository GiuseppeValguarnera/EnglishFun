import mongoose from 'mongoose';

const friendSchema = new mongoose.Schema({
  owner: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
  friendUsername: { type: String, required: true, trim: true }
}, { timestamps: true });

friendSchema.index({ owner: 1, friendUsername: 1 }, { unique: true });

export default mongoose.model('Friend', friendSchema);
