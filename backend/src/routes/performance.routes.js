const r = require('express').Router();
const c = require('../controllers/performance.controller');
const { authRequired, allowRoles } = require('../middleware/auth');
r.use(authRequired);
r.get('/', allowRoles('admin','hr'), c.list);
r.post('/', allowRoles('admin','hr'), c.create);
r.get('/me', c.mine);
module.exports = r;
