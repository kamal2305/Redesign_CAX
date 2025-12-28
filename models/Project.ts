
import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true, enum: ['Residential', 'Commercial', 'Interior', 'Urban'] },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  featured: { type: Boolean, default: false }
});

export const ProjectModel = mongoose.model('Project', ProjectSchema);
