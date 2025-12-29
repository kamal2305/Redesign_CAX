import mongoose from 'mongoose';

const ContactSchema = new mongoose.Schema({
  firstName: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 100
  },
  lastName: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 100
  },
  email: { 
    type: String, 
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 255,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address']
  },
  inquiryType: { 
    type: String, 
    required: true,
    enum: ['General Inquiry', 'Project Consultation', 'Career Opportunity'],
    default: 'General Inquiry'
  },
  message: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 5000
  },
  status: {
    type: String,
    enum: ['new', 'read', 'replied', 'archived'],
    default: 'new'
  },
  submittedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient queries
ContactSchema.index({ email: 1, submittedAt: -1 });
ContactSchema.index({ status: 1 });

export const ContactModel = mongoose.model('Contact', ContactSchema);

