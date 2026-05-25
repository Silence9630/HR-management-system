const Performance = require('../models/Performance');
const Employee = require('../models/Employee');

exports.list = async (req, res, next) => {
  try {
    const { employee } = req.query;
    const filter = {};
    if (employee) filter.employee = employee;
    res.json(await Performance.find(filter).populate('employee').populate('evaluator', 'name email').sort('-createdAt'));
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { employee, period, score, comments } = req.body;
    if (score < 0 || score > 100) return res.status(400).json({ message: 'score must be 0-100' });
    const perf = await Performance.create({ employee, period, score, comments, evaluator: req.user._id });
    res.status(201).json(perf);
  } catch (e) { next(e); }
};

exports.mine = async (req, res, next) => {
  try {
    const emp = req.user.employee || (await Employee.findOne({ email: req.user.email }))?._id;
    if (!emp) return res.json([]);
    res.json(await Performance.find({ employee: emp }).populate('evaluator', 'name').sort('-createdAt'));
  } catch (e) { next(e); }
};
