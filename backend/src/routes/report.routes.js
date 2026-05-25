const r = require('express').Router();
const c = require('../controllers/report.controller');
const { authRequired, allowRoles } = require('../middleware/auth');
r.use(authRequired, allowRoles('admin','hr'));
r.get('/employees', c.employees);
r.get('/attendance', c.attendance);
r.get('/payroll', c.payroll);
r.get('/leaves', c.leaves);
module.exports = r;
