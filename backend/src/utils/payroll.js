/** Pure function: compute net pay from payroll components. */
function computeNetPay({ basicSalary = 0, overtime = 0, allowances = 0, bonus = 0, taxDeduction = 0, otherDeductions = 0 }) {
  const gross = Number(basicSalary) + Number(overtime) + Number(allowances) + Number(bonus);
  const deductions = Number(taxDeduction) + Number(otherDeductions);
  return Math.max(0, Math.round((gross - deductions) * 100) / 100);
}
module.exports = { computeNetPay };
