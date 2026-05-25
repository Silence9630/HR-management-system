const r = require('express').Router();
const c = require('../controllers/leave.controller');
const { authRequired, allowRoles } = require('../middleware/auth');
r.use(authRequired);
r.post('/', c.apply);
r.get('/me', c.mine);
r.get('/', allowRoles('admin','hr'), c.all);
r.patch('/:id/decision', allowRoles('admin','hr'), c.decide);
module.exports = r;
