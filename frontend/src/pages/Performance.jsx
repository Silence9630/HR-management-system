import { useEffect, useState } from 'react';
import api from '../api/client';
import DataTable from '../components/DataTable';
import { useAuth } from '../context/AuthContext';

export default function Performance() {
  const { user } = useAuth();
  const isStaff = ['admin','hr'].includes(user.role);
  const [list, setList] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ employee: '', period: '', score: 80, comments: '' });

  async function load() {
    if (isStaff) {
      setList((await api.get('/performance')).data);
      setEmployees((await api.get('/employees')).data);
    } else {
      setList((await api.get('/performance/me')).data);
    }
  }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  async function submit(e) {
    e.preventDefault();
    try { await api.post('/performance', form); load(); }
    catch (e) { alert(e.response?.data?.message || 'Error'); }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Performance</h1>

      {isStaff && (
        <form onSubmit={submit} className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-4 gap-2">
          <select required value={form.employee} onChange={(e) => setForm({ ...form, employee: e.target.value })} className="border rounded px-3 py-2">
            <option value="">Select employee…</option>
            {employees.map(e => <option key={e._id} value={e._id}>{e.fullName}</option>)}
          </select>
          <input required placeholder="Period (e.g. 2025-Q1)" value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} className="border rounded px-3 py-2" />
          <input type="number" min="0" max="100" required value={form.score} onChange={(e) => setForm({ ...form, score: Number(e.target.value) })} className="border rounded px-3 py-2" />
          <input placeholder="Comments" value={form.comments} onChange={(e) => setForm({ ...form, comments: e.target.value })} className="border rounded px-3 py-2" />
          <button className="md:col-span-4 bg-brand text-white py-2 rounded">Add evaluation</button>
        </form>
      )}

      <DataTable
        columns={[
          ...(isStaff ? [{ key: 'employee', label: 'Employee', render: (r) => r.employee?.fullName || '-' }] : []),
          { key: 'period', label: 'Period' },
          { key: 'score', label: 'Score' },
          { key: 'comments', label: 'Comments' },
          { key: 'evaluator', label: 'Evaluator', render: (r) => r.evaluator?.name || '-' },
        ]}
        rows={list}
      />
    </div>
  );
}
