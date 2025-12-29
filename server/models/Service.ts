
import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  tagline: { type: String, trim: true },
  features: [{ type: String }]
}, {
  timestamps: true
});

export const ServiceModel = mongoose.model('Service', ServiceSchema);
