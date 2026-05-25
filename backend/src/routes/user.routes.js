const r = require('express').Router();
const c = require('../controllers/user.controller');
const { authRequired, allowRoles } = require('../middleware/auth');
r.use(authRequired, allowRoles('admin'));
r.get('/', c.list);
r.patch('/:id/role', c.updateRole);
r.delete('/:id', c.remove);
module.exports = r;
