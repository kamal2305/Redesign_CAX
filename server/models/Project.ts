
import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { 
    type: String, 
    required: true, 
    enum: ['Residential', 'Commercial', 'Interior', 'Urban'] 
  },
  location: { type: String, trim: true },
  year: { type: Number },
  description: { type: String, required: true },
  images: [{ type: String }], // Multiple images for gallery
  imageUrl: { type: String, required: true }, // Main/thumbnail image
  client: { type: String, trim: true },
  budget: { type: String, trim: true },
  area: { type: String, trim: true },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Indexes for efficient queries
ProjectSchema.index({ category: 1 });
ProjectSchema.index({ featured: 1 });
ProjectSchema.index({ year: -1 });

export const ProjectModel = mongoose.model('Project', ProjectSchema);
