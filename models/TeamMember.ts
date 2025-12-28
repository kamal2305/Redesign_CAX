
import mongoose from 'mongoose';

const TeamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  imageUrl: { type: String, required: true }
});

export const TeamMemberModel = mongoose.model('TeamMember', TeamMemberSchema);
