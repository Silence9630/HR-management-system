const User = require('../models/User');

exports.list = async (_req, res, next) => {
  try { res.json(await User.find().select('-password').sort('-createdAt')); }
  catch (e) { next(e); }
};

exports.updateRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['admin', 'hr', 'employee'].includes(role)) return res.status(400).json({ message: 'invalid role' });
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ ok: true });
  } catch (e) { next(e); }
};
