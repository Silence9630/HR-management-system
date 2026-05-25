const mongoose = require('mongoose');
const leaveSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  type:     { type: String, enum: ['annual', 'sick', 'maternity', 'emergency'], required: true },
  startDate:{ type: Date, required: true },
  endDate:  { type: Date, required: true },
  reason:   { type: String, default: '' },
  status:   { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  decidedBy:{ type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  decidedAt:{ type: Date, default: null },
}, { timestamps: true });
module.exports = mongoose.model('Leave', leaveSchema);
