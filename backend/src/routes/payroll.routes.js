const r = require('express').Router();
const c = require('../controllers/payroll.controller');
const { authRequired, allowRoles } = require('../middleware/auth');
r.use(authRequired);
r.get('/', allowRoles('admin','hr'), c.list);
r.post('/', allowRoles('admin','hr'), c.create);
r.get('/me', c.mine);
r.get('/:id/payslip', c.payslip);
module.exports = r;
