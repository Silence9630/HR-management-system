const Payroll = require('../models/Payroll');
const Employee = require('../models/Employee');
const { computeNetPay } = require('../utils/payroll');
const { streamPdf, header, table } = require('../utils/pdf');

exports.list = async (req, res, next) => {
  try {
    const { employee, month, year } = req.query;
    const filter = {};
    if (employee) filter.employee = employee;
    if (month) filter.month = Number(month);
    if (year) filter.year = Number(year);
    res.json(await Payroll.find(filter).populate('employee').sort('-year -month'));
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { employee, month, year, basicSalary, overtime, allowances, bonus, taxDeduction, otherDeductions } = req.body;
    const emp = await Employee.findById(employee);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    const basic = basicSalary != null ? Number(basicSalary) : emp.salary;
    const netPay = computeNetPay({ basicSalary: basic, overtime, allowances, bonus, taxDeduction, otherDeductions });
    const payroll = await Payroll.findOneAndUpdate(
      { employee, month, year },
      { $set: { employee, month, year, basicSalary: basic, overtime, allowances, bonus, taxDeduction, otherDeductions, netPay } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(payroll);
  } catch (e) { next(e); }
};

exports.mine = async (req, res, next) => {
  try {
    const emp = req.user.employee || (await Employee.findOne({ email: req.user.email }))?._id;
    if (!emp) return res.json([]);
    res.json(await Payroll.find({ employee: emp }).sort('-year -month'));
  } catch (e) { next(e); }
};

exports.payslip = async (req, res, next) => {
  try {
    const p = await Payroll.findById(req.params.id).populate({ path: 'employee', populate: 'department' });
    if (!p) return res.status(404).json({ message: 'Payroll not found' });
    // Authorize: HR/admin OR same employee
    const isOwner = req.user.role === 'employee' && String(p.employee.email).toLowerCase() === String(req.user.email).toLowerCase();
    if (!['admin','hr'].includes(req.user.role) && !isOwner) return res.status(403).json({ message: 'Forbidden' });
    streamPdf(res, `payslip_${p.year}_${p.month}.pdf`, (doc) => {
      header(doc, `Payslip — ${p.month}/${p.year}`);
      doc.fontSize(11);
      doc.text(`Employee: ${p.employee.fullName}`);
      doc.text(`Email: ${p.employee.email}`);
      doc.text(`Department: ${p.employee.department?.name || '-'}`);
      doc.text(`Position: ${p.employee.position}`);
      doc.moveDown();
      const rows = [
        { k: 'Basic Salary',     v: p.basicSalary },
        { k: 'Overtime',         v: p.overtime },
        { k: 'Allowances',       v: p.allowances },
        { k: 'Bonus',            v: p.bonus },
        { k: 'Tax Deduction',    v: -p.taxDeduction },
        { k: 'Other Deductions', v: -p.otherDeductions },
      ];
      table(doc, [{ key: 'k', label: 'Component', width: 250 }, { key: 'v', label: 'Amount', width: 150 }], rows);
      doc.moveDown();
      doc.font('Helvetica-Bold').fontSize(13).text(`Net Pay: ${p.netPay}`);
    });
  } catch (e) { next(e); }
};
