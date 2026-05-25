const Leave = require('../models/Leave');
const Employee = require('../models/Employee');

async function resolveEmployee(req) {
  if (req.user.employee) return req.user.employee;
  const emp = await Employee.findOne({ email: req.user.email });
  return emp ? emp._id : null;
}

exports.apply = async (req, res, next) => {
  try {
    const employee = await resolveEmployee(req);
    if (!employee) return res.status(400).json({ message: 'No employee profile linked to user' });
    const { type, startDate, endDate, reason } = req.body;
    if (!['annual','sick','maternity','emergency'].includes(type)) return res.status(400).json({ message: 'invalid leave type' });
    if (new Date(endDate) < new Date(startDate)) return res.status(400).json({ message: 'endDate before startDate' });
    const leave = await Leave.create({ employee, type, startDate, endDate, reason });
    res.status(201).json(leave);
  } catch (e) { next(e); }
};

exports.mine = async (req, res, next) => {
  try {
    const employee = await resolveEmployee(req);
    if (!employee) return res.json([]);
    res.json(await Leave.find({ employee }).sort('-createdAt'));
  } catch (e) { next(e); }
};

exports.all = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;
    res.json(await Leave.find(filter).populate('employee').sort('-createdAt'));
  } catch (e) { next(e); }
};

exports.decide = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['approved','rejected'].includes(status)) return res.status(400).json({ message: 'invalid status' });
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status, decidedBy: req.user._id, decidedAt: new Date() },
      { new: true }
    ).populate('employee');
    if (!leave) return res.status(404).json({ message: 'Leave not found' });
    res.json(leave);
  } catch (e) { next(e); }
};
