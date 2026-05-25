import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

function Stat({ label, value }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <div className="text-xs text-slate-500 uppercase">{label}</div>
      <div className="text-2xl font-bold text-brand mt-1">{value}</div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ employees: '-', departments: '-', pendingLeaves: '-' });

  useEffect(() => {
    if (!['admin','hr'].includes(user.role)) return;
    Promise.all([
      api.get('/employees').then(r => r.data.length),
      api.get('/departments').then(r => r.data.length),
      api.get('/leaves?status=pending').then(r => r.data.length),
    ]).then(([employees, departments, pendingLeaves]) => setStats({ employees, departments, pendingLeaves }))
      .catch(() => {});
  }, [user.role]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
      {['admin','hr'].includes(user.role) ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Stat label="Employees" value={stats.employees} />
          <Stat label="Departments" value={stats.departments} />
          <Stat label="Pending leave requests" value={stats.pendingLeaves} />
        </div>
      ) : (
        <p className="text-slate-600">Use the sidebar to view your attendance, apply for leave, check your salary, or view your performance records.</p>
      )}
    </div>
  );
}
