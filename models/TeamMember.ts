
import mongoose from 'mongoose';

const TeamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  bio: { type: String, trim: true },
  imageUrl: { type: String, required: true },
  specializations: [{ type: String }],
  email: { type: String, trim: true, lowercase: true },
  linkedin: { type: String, trim: true },
  twitter: { type: String, trim: true },
  experience: { type: String, trim: true },
  education: { type: String, trim: true }
}, {
  timestamps: true
});

export const TeamMemberModel = mongoose.model('TeamMember', TeamMemberSchema);
