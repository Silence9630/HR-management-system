import { useEffect, useState } from 'react';
import api from '../api/client';
import DataTable from '../components/DataTable';
import { useAuth } from '../context/AuthContext';

export default function Leaves() {
  const { user } = useAuth();
  const isStaff = ['admin','hr'].includes(user.role);
  const [mine, setMine] = useState([]);
  const [all, setAll] = useState([]);
  const [form, setForm] = useState({ type: 'annual', startDate: '', endDate: '', reason: '' });

  async function load() {
    setMine((await api.get('/leaves/me')).data);
    if (isStaff) setAll((await api.get('/leaves')).data);
  }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  async function apply(e) {
    e.preventDefault();
    try { await api.post('/leaves', form); setForm({ type: 'annual', startDate: '', endDate: '', reason: '' }); load(); }
    catch (e) { alert(e.response?.data?.message || 'Error'); }
  }
  async function decide(id, status) {
    await api.patch(`/leaves/${id}/decision`, { status }); load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Leaves</h1>

      <form onSubmit={apply} className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-4 gap-2">
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="border rounded px-3 py-2">
          <option value="annual">Annual</option><option value="sick">Sick</option>
          <option value="maternity">Maternity</option><option value="emergency">Emergency</option>
        </select>
        <input type="date" required value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="border rounded px-3 py-2" />
        <input type="date" required value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="border rounded px-3 py-2" />
        <input placeholder="Reason" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="border rounded px-3 py-2" />
        <button className="md:col-span-4 bg-brand text-white py-2 rounded">Apply for leave</button>
      </form>

      <div>
        <h2 className="font-semibold mb-2">My requests</h2>
        <DataTable
          columns={[
            { key: 'type', label: 'Type' },
            { key: 'startDate', label: 'From', render: (r) => new Date(r.startDate).toLocaleDateString() },
            { key: 'endDate',   label: 'To',   render: (r) => new Date(r.endDate).toLocaleDateString() },
            { key: 'reason', label: 'Reason' },
            { key: 'status', label: 'Status' },
          ]}
          rows={mine}
        />
      </div>

      {isStaff && (
        <div>
          <h2 className="font-semibold mb-2">All requests</h2>
          <DataTable
            columns={[
              { key: 'employee', label: 'Employee', render: (r) => r.employee?.fullName || '-' },
              { key: 'type', label: 'Type' },
              { key: 'startDate', label: 'From', render: (r) => new Date(r.startDate).toLocaleDateString() },
              { key: 'endDate',   label: 'To',   render: (r) => new Date(r.endDate).toLocaleDateString() },
              { key: 'status', label: 'Status' },
              { key: 'actions', label: '', render: (r) => r.status === 'pending' ? (
                <div className="flex gap-2">
                  <button onClick={() => decide(r._id, 'approved')} className="text-green-700 text-sm">Approve</button>
                  <button onClick={() => decide(r._id, 'rejected')} className="text-red-600 text-sm">Reject</button>
                </div>
              ) : null },
            ]}
            rows={all}
          />
        </div>
      )}
    </div>
  );
}
