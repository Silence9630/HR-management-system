const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  fullName:    { type: String, required: true, trim: true },
  gender: { type: String, enum: ['Male', 'Female'], required: false, default: 'Male' },
  dateOfBirth: { type: Date, required: true },
  email:       { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone:       { type: String, required: true, trim: true },
  address:     { type: String, default: '' },
  position:    { type: String, required: true, trim: true },
  department:  { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  salary:      { type: Number, required: true, min: 0 },
  joiningDate: { type: Date,   required: true },
  photo:       { type: String, default: '' }, // /uploads/filename
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
}, { timestamps: true });

employeeSchema.index({ fullName: 'text', email: 'text', position: 'text' });

module.exports = mongoose.model('Employee', employeeSchema);
