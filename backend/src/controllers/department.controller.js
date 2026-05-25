const Department = require('../models/Department');
const Employee = require('../models/Employee');

exports.list = async (_req, res, next) => {
  try {
    const depts = await Department.find().sort('name');
    const counts = await Employee.aggregate([{ $group: { _id: '$department', count: { $sum: 1 } } }]);
    const map = Object.fromEntries(counts.map(c => [String(c._id), c.count]));
    res.json(depts.map(d => ({ ...d.toObject(), employeeCount: map[String(d._id)] || 0 })));
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try { res.status(201).json(await Department.create(req.body)); }
  catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const d = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!d) return res.status(404).json({ message: 'Department not found' });
    res.json(d);
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const count = await Employee.countDocuments({ department: req.params.id });
    if (count > 0) return res.status(400).json({ message: 'Department has employees; reassign them first' });
    const d = await Department.findByIdAndDelete(req.params.id);
    if (!d) return res.status(404).json({ message: 'Department not found' });
    res.json({ ok: true });
  } catch (e) { next(e); }
};
