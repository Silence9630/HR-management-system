/** Seed an initial admin user, a few departments, and one employee. */
require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Department = require('../models/Department');
const Employee = require('../models/Employee');

(async () => {
  try {
    await connectDB();

    const adminEmail = 'admin@smarttech.local';
    if (!(await User.findOne({ email: adminEmail }))) {
      await User.create({ name: 'System Admin', email: adminEmail, password: 'Admin@12345', role: 'admin' });
      console.log('Created admin: admin@smarttech.local / Admin@12345');
    }

    const hrEmail = 'hr@smarttech.local';
    if (!(await User.findOne({ email: hrEmail }))) {
      await User.create({ name: 'HR Manager', email: hrEmail, password: 'Hr@12345', role: 'hr' });
      console.log('Created HR: hr@smarttech.local / Hr@12345');
    }

    const depts = ['Administration', 'Finance', 'IT', 'Marketing', 'Human Resources'];
    for (const name of depts) {
      await Department.updateOne({ name }, { $setOnInsert: { name, description: `${name} department` } }, { upsert: true });
    }

    const it = await Department.findOne({ name: 'IT' });
    const sampleEmail = 'jane.doe@smarttech.local';
    if (!(await Employee.findOne({ email: sampleEmail }))) {
      await Employee.create({
        fullName: 'Jane Doe', gender: 'female', dateOfBirth: new Date('1995-06-15'),
        email: sampleEmail, phone: '+250788000000', address: 'Kigali',
        position: 'Software Engineer', department: it._id, salary: 1200,
        joiningDate: new Date('2023-01-10'),
      });
      const u = await User.findOne({ email: sampleEmail });
      if (!u) {
        const created = await User.create({ name: 'Jane Doe', email: sampleEmail, password: 'Employee@123', role: 'employee' });
        await Employee.updateOne({ email: sampleEmail }, { user: created._id });
        console.log('Created employee user: jane.doe@smarttech.local / Employee@123');
      }
    }

    console.log('Seed complete');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
