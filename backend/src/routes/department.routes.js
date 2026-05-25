const r = require('express').Router();
const c = require('../controllers/department.controller');
const { authRequired, allowRoles } = require('../middleware/auth');
r.use(authRequired);
r.get('/', c.list);
r.post('/', allowRoles('admin','hr'), c.create);
r.put('/:id', allowRoles('admin','hr'), c.update);
r.delete('/:id', allowRoles('admin','hr'), c.remove);
module.exports = r;
