const mongoose = require('mongoose');
const performanceSchema = new mongoose.Schema({
  employee:  { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  period:    { type: String, required: true }, // e.g. "2025-Q1"
  score:     { type: Number, required: true, min: 0, max: 100 },
  comments:  { type: String, default: '' },
  evaluator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });
module.exports = mongoose.model('Performance', performanceSchema);
