import { useEffect, useState } from 'react';
import api from '../api/client';
import DataTable from '../components/DataTable';
import { useAuth } from '../context/AuthContext';

export default function Attendance() {
  const { user } = useAuth();
  const isStaff = ['admin','hr'].includes(user.role);
  const [today, setToday] = useState(null);
  const [mine, setMine] = useState([]);
  const [all, setAll] = useState([]);
  const [filterDate, setFilterDate] = useState('');

  async function loadEmployee() {
    setToday((await api.get('/attendance/me/today')).data);
    setMine((await api.get('/attendance/me')).data);
  }
  async function loadAll() {
    setAll((await api.get('/attendance', { params: filterDate ? { date: filterDate } : {} })).data);
  }

  useEffect(() => { loadEmployee(); if (isStaff) loadAll(); /* eslint-disable-next-line */ }, []);

  async function checkIn() {
    try { await api.post('/attendance/check-in'); loadEmployee(); }
    catch (e) { alert(e.response?.data?.message || 'Error'); }
  }
  async function checkOut() {
    try { await api.post('/attendance/check-out'); loadEmployee(); }
    catch (e) { alert(e.response?.data?.message || 'Error'); }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Attendance</h1>

      <div className="bg-white p-4 rounded shadow flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex-1">
          <div className="text-sm text-slate-500">Today</div>
          <div>{today?.checkIn ? `Checked in at ${new Date(today.checkIn).toLocaleTimeString()}` : 'Not checked in'} {today?.late && <span className="text-red-600">(late)</span>}</div>
          <div>{today?.checkOut ? `Checked out at ${new Date(today.checkOut).toLocaleTimeString()}` : ''}</div>
        </div>
        <button onClick={checkIn} disabled={!!today?.checkIn} className="bg-brand text-white px-4 py-2 rounded disabled:opacity-50">Check in</button>
        <button onClick={checkOut} disabled={!today?.checkIn || !!today?.checkOut} className="bg-slate-700 text-white px-4 py-2 rounded disabled:opacity-50">Check out</button>
      </div>

      <div>
        <h2 className="font-semibold mb-2">My recent attendance</h2>
        <DataTable
          columns={[
            { key: 'date', label: 'Date' },
            { key: 'checkIn',  label: 'Check in',  render: (r) => r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : '-' },
            { key: 'checkOut', label: 'Check out', render: (r) => r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : '-' },
            { key: 'late', label: 'Late', render: (r) => r.late ? 'Yes' : 'No' },
          ]}
          rows={mine}
        />
      </div>

      {isStaff && (
        <div>
          <h2 className="font-semibold mb-2">All attendance</h2>
          <form onSubmit={(e) => { e.preventDefault(); loadAll(); }} className="flex gap-2 mb-2">
            <input type="date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} className="border rounded px-3 py-2" />
            <button className="bg-slate-700 text-white px-3 rounded">Filter</button>
          </form>
          <DataTable
            columns={[
              { key: 'employee', label: 'Employee', render: (r) => r.employee?.fullName || '-' },
              { key: 'date', label: 'Date' },
              { key: 'checkIn',  label: 'In',  render: (r) => r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : '-' },
              { key: 'checkOut', label: 'Out', render: (r) => r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : '-' },
              { key: 'late', label: 'Late', render: (r) => r.late ? 'Yes' : 'No' },
            ]}
            rows={all}
          />
        </div>
      )}
    </div>
  );
}
