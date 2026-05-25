const Employee = require('../models/Employee');
const Attendance = require('../models/Attendance');
const Payroll = require('../models/Payroll');
const Leave = require('../models/Leave');
const { streamPdf, header, table } = require('../utils/pdf');

exports.employees = async (_req, res, next) => {
  try {
    const list = await Employee.find().populate('department').sort('fullName');
    streamPdf(res, 'employees_report.pdf', (doc) => {
      header(doc, 'Employees Report');
      table(doc, [
        { key: 'fullName',   label: 'Name',       width: 140 },
        { key: 'email',      label: 'Email',      width: 160 },
        { key: 'position',   label: 'Position',   width: 100 },
        { key: 'department', label: 'Department', width: 100 },
      ], list.map(e => ({ fullName: e.fullName, email: e.email, position: e.position, department: e.department?.name || '-' })));
    });
  } catch (e) { next(e); }
};

exports.attendance = async (req, res, next) => {
  try {
    const { date } = req.query;
    const filter = {};
    if (date) filter.date = date;
    const list = await Attendance.find(filter).populate('employee').sort('-date');
    streamPdf(res, 'attendance_report.pdf', (doc) => {
      header(doc, `Attendance Report ${date ? '— ' + date : ''}`);
      table(doc, [
        { key: 'name',  label: 'Employee', width: 160 },
        { key: 'date',  label: 'Date',     width: 90 },
        { key: 'in',    label: 'Check In', width: 110 },
        { key: 'out',   label: 'Check Out',width: 110 },
        { key: 'late',  label: 'Late',     width: 50 },
      ], list.map(a => ({
        name: a.employee?.fullName || '-',
        date: a.date,
        in:   a.checkIn ? new Date(a.checkIn).toLocaleTimeString() : '-',
        out:  a.checkOut ? new Date(a.checkOut).toLocaleTimeString() : '-',
        late: a.late ? 'Yes' : 'No',
      })));
    });
  } catch (e) { next(e); }
};

exports.payroll = async (req, res, next) => {
  try {
    const { month, year } = req.query;
    const filter = {};
    if (month) filter.month = Number(month);
    if (year) filter.year = Number(year);
    const list = await Payroll.find(filter).populate('employee').sort('-year -month');
    streamPdf(res, 'payroll_report.pdf', (doc) => {
      header(doc, `Payroll Report ${month && year ? `— ${month}/${year}` : ''}`);
      table(doc, [
        { key: 'name',   label: 'Employee', width: 160 },
        { key: 'period', label: 'Period',   width: 80 },
        { key: 'basic',  label: 'Basic',    width: 70 },
        { key: 'gross',  label: 'Gross',    width: 70 },
        { key: 'net',    label: 'Net Pay',  width: 80 },
      ], list.map(p => ({
        name: p.employee?.fullName || '-',
        period: `${p.month}/${p.year}`,
        basic: p.basicSalary,
        gross: p.basicSalary + p.overtime + p.allowances + p.bonus,
        net: p.netPay,
      })));
    });
  } catch (e) { next(e); }
};

exports.leaves = async (_req, res, next) => {
  try {
    const list = await Leave.find().populate('employee').sort('-createdAt');
    streamPdf(res, 'leaves_report.pdf', (doc) => {
      header(doc, 'Leave Report');
      table(doc, [
        { key: 'name',  label: 'Employee', width: 140 },
        { key: 'type',  label: 'Type',     width: 80 },
        { key: 'start', label: 'Start',    width: 90 },
        { key: 'end',   label: 'End',      width: 90 },
        { key: 'status',label: 'Status',   width: 80 },
      ], list.map(l => ({
        name: l.employee?.fullName || '-',
        type: l.type,
        start: new Date(l.startDate).toLocaleDateString(),
        end: new Date(l.endDate).toLocaleDateString(),
        status: l.status,
      })));
    });
  } catch (e) { next(e); }
};
