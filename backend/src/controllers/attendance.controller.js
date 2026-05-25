const Attendance = require('../models/Attendance');
const Employee = require('../models/Employee');
const User = require('../models/User');
const Department = require('../models/Department'); // adjust path if needed

const todayKey = () => new Date().toISOString().slice(0, 10);

/**
 * Get or create a default department so we have a valid ObjectId.
 */
async function getDefaultDepartment() {
  let dept = await Department.findOne({ name: 'General' });
  if (!dept) {
    dept = new Department({ name: 'General', description: 'Default department' });
    await dept.save();
  }
  return dept._id;
}
/**
 * Resolve the employee record for the current user.
 * If not linked, try to find by email.
 * If still missing, auto-create a basic employee and link it.
 */
async function resolveEmployee(req) {
  // Already linked
  if (req.user.employee) return req.user.employee;

  // Try to find existing Employee by email
  let emp = await Employee.findOne({ email: req.user.email });
  if (!emp) {
    // Get or create a default department
    const defaultDeptId = await getDefaultDepartment();

    // Use a valid gender from your enum (change to 'Male' or 'Female' as needed)
    // If you're unsure, you can fetch the enum from the schema, but 'Male' is common.
    const validGender = 'Male';   // or 'Female' – adjust to match your schema

    // Full name fallback: use req.user.name, otherwise email local part
    const fullName = req.user.name || req.user.email.split('@')[0] || 'Employee';

    emp = new Employee({
      email: req.user.email,
      fullName: fullName,
      department: defaultDeptId,
      joiningDate: new Date(),
      salary: 0,
      phone: '000-000-0000',
      dateOfBirth: new Date('2000-01-01'),
      gender: validGender,          // now a valid enum value
      position: 'Employee',
    });

    try {
      await emp.save();
      await User.findByIdAndUpdate(req.user._id, { employee: emp._id });
    } catch (err) {
      console.error('❌ Employee creation failed:', err.errors || err);
      throw new Error(`Could not create employee: ${err.message}`);
    }
  }
  return emp._id;
}
exports.checkIn = async (req, res, next) => {
  try {
    const employee = await resolveEmployee(req);
    if (!employee) {
      return res.status(400).json({ message: 'No employee profile linked to user' });
    }

    const date = todayKey();
    const existing = await Attendance.findOne({ employee, date });
    if (existing?.checkIn) {
      return res.status(409).json({ message: 'Already checked in today' });
    }

    const now = new Date();
    const late = now.getHours() > 9 || (now.getHours() === 9 && now.getMinutes() > 0);
    const att = await Attendance.findOneAndUpdate(
      { employee, date },
      { $set: { checkIn: now, late } },
      { upsert: true, new: true }
    );
    res.json(att);
  } catch (e) {
    next(e);
  }
};

exports.checkOut = async (req, res, next) => {
  try {
    const employee = await resolveEmployee(req);
    if (!employee) return res.status(400).json({ message: 'No employee profile linked to user' });

    const date = todayKey();
    const att = await Attendance.findOne({ employee, date });
    if (!att?.checkIn) return res.status(400).json({ message: 'Check in first' });
    if (att.checkOut) return res.status(409).json({ message: 'Already checked out' });

    att.checkOut = new Date();
    await att.save();
    res.json(att);
  } catch (e) {
    next(e);
  }
};

exports.myToday = async (req, res, next) => {
  try {
    const employee = await resolveEmployee(req);
    if (!employee) return res.json(null);
    res.json(await Attendance.findOne({ employee, date: todayKey() }));
  } catch (e) {
    next(e);
  }
};

exports.myHistory = async (req, res, next) => {
  try {
    const employee = await resolveEmployee(req);
    if (!employee) return res.json([]);
    res.json(await Attendance.find({ employee }).sort('-date').limit(60));
  } catch (e) {
    next(e);
  }
};

exports.all = async (req, res, next) => {
  try {
    const { date, employee } = req.query;
    const filter = {};
    if (date) filter.date = date;
    if (employee) filter.employee = employee;
    const list = await Attendance.find(filter).populate('employee').sort('-date');
    res.json(list);
  } catch (e) {
    next(e);
  }
};