import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import DataTable from '../components/DataTable';

export default function Employees() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState('');

  async function load() {
    const { data } = await api.get('/employees', { params: q ? { q } : {} });
    setList(data);
  }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  async function remove(id) {
    if (!confirm('Delete this employee?')) return;
    await api.delete(`/employees/${id}`); load();
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center gap-2">
        <h1 className="text-2xl font-bold">Employees</h1>
        <Link to="/employees/new" className="bg-brand text-white px-3 py-2 rounded">+ Add employee</Link>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); load(); }} className="flex gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, position..." className="border rounded px-3 py-2 flex-1 max-w-md" />
        <button className="bg-slate-700 text-white px-3 rounded">Search</button>
      </form>
      <DataTable
        columns={[
          { key: 'photo', label: '', render: (r) => r.photo ? <img src={`${import.meta.env.VITE_API_URL?.replace('/api','') || 'http://localhost:5000'}${r.photo}`} className="w-8 h-8 rounded-full object-cover" /> : <div className="w-8 h-8 bg-slate-200 rounded-full" /> },
          { key: 'fullName', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'position', label: 'Position' },
          { key: 'department', label: 'Department', render: (r) => r.department?.name || '-' },
          { key: 'salary', label: 'Salary' },
          { key: 'actions', label: '', render: (r) => (
            <div className="flex gap-2">
              <Link to={`/employees/${r._id}/edit`} className="text-brand hover:underline text-sm">Edit</Link>
              <button onClick={() => remove(r._id)} className="text-red-600 hover:underline text-sm">Delete</button>
            </div>
          )},
        ]}
        rows={list}
        empty="No employees yet"
      />
    </div>
  );
}
