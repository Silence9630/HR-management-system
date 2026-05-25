const Employee = require('../models/Employee');

exports.list = async (req, res, next) => {
  try {
    const { q, department } = req.query;
    const filter = {};
    if (department) filter.department = department;
    if (q) filter.$or = [
      { fullName: new RegExp(q, 'i') },
      { email:    new RegExp(q, 'i') },
      { position: new RegExp(q, 'i') },
    ];
    const list = await Employee.find(filter).populate('department').sort('-createdAt');
    res.json(list);
  } catch (e) { next(e); }
};

exports.get = async (req, res, next) => {
  try {
    const emp = await Employee.findById(req.params.id).populate('department');
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = `/uploads/${req.file.filename}`;
    const emp = await Employee.create(data);
    res.status(201).json(emp);
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = `/uploads/${req.file.filename}`;
    const emp = await Employee.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json({ ok: true });
  } catch (e) { next(e); }
};
