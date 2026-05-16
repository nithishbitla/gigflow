const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  text:      { type: String, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
});

const StageHistorySchema = new mongoose.Schema({
  from:      String,
  to:        String,
  changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  changedAt: { type: Date, default: Date.now },
});

const LeadSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true },
  email:      { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone:      { type: String, trim: true },
  role:       { type: String, required: true, trim: true },
  source:     { type: String, enum: ['LinkedIn', 'Referral', 'Indeed', 'Direct', 'Other'], default: 'Other' },
  stage: {
    type: String,
    enum: ['Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'],
    default: 'Applied',
  },
  fitScore:      { type: Number, min: 0, max: 100, default: 0 },
  tags:          [{ type: String, trim: true }],
  resumeUrl:     { type: String },
  notes:         [NoteSchema],
  stageHistory:  [StageHistorySchema],
  assignedTo:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  interviewDate: { type: Date },
  isArchived:    { type: Boolean, default: false },
}, { timestamps: true });

// Full-text search index
LeadSchema.index({ name: 'text', role: 'text', tags: 'text' });

module.exports = mongoose.model('Lead', LeadSchema);
