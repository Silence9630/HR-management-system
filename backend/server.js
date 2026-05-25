/**
 * SmartTech HRMS - API entrypoint.
 * Loads env, connects MongoDB, mounts routes, starts HTTP server.
 */
require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*', credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'smarttech-hrms' }));

app.use('/api/auth',        require('./src/routes/auth.routes'));
app.use('/api/users',       require('./src/routes/user.routes'));
app.use('/api/employees',   require('./src/routes/employee.routes'));
app.use('/api/departments', require('./src/routes/department.routes'));
app.use('/api/attendance',  require('./src/routes/attendance.routes'));
app.use('/api/leaves',      require('./src/routes/leave.routes'));
app.use('/api/payroll',     require('./src/routes/payroll.routes'));
app.use('/api/performance', require('./src/routes/performance.routes'));
app.use('/api/reports',     require('./src/routes/report.routes'));

app.use((_req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`HRMS API listening on :${PORT}`));
});
