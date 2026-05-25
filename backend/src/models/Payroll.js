const mongoose = require('mongoose');
const payrollSchema = new mongoose.Schema({
  employee:    { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  month:       { type: Number, required: true, min: 1, max: 12 },
  year:        { type: Number, required: true },
  basicSalary: { type: Number, required: true, min: 0 },
  overtime:    { type: Number, default: 0, min: 0 },
  allowances:  { type: Number, default: 0, min: 0 },
  taxDeduction:{ type: Number, default: 0, min: 0 },
  otherDeductions: { type: Number, default: 0, min: 0 },
  bonus:       { type: Number, default: 0, min: 0 },
  netPay:      { type: Number, required: true },
  paidAt:      { type: Date, default: Date.now },
}, { timestamps: true });
payrollSchema.index({ employee: 1, month: 1, year: 1 }, { unique: true });
module.exports = mongoose.model('Payroll', payrollSchema);
