import { useEffect, useState } from 'react';
import api from '../api/client';
import DataTable from '../components/DataTable';

export default function Departments() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [editing, setEditing] = useState(null);

  async function load() { setList((await api.get('/departments')).data); }
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault();
    if (editing) await api.put(`/departments/${editing}`, form);
    else         await api.post('/departments', form);
    setForm({ name: '', description: '' }); setEditing(null); load();
  }

  async function remove(id) {
    if (!confirm('Delete this department?')) return;
    try { await api.delete(`/departments/${id}`); load(); }
    catch (e) { alert(e.response?.data?.message || 'Delete failed'); }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Departments</h1>
      <form onSubmit={submit} className="bg-white p-4 rounded shadow flex flex-col md:flex-row gap-2">
        <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border rounded px-3 py-2 flex-1" />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="border rounded px-3 py-2 flex-1" />
        <button className="bg-brand text-white px-4 py-2 rounded">{editing ? 'Update' : 'Add'}</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setForm({ name: '', description: '' }); }} className="px-3 py-2 border rounded">Cancel</button>}
      </form>
      <DataTable
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'description', label: 'Description' },
          { key: 'employeeCount', label: 'Employees' },
          { key: 'actions', label: '', render: (r) => (
            <div className="flex gap-2">
              <button onClick={() => { setEditing(r._id); setForm({ name: r.name, description: r.description || '' }); }} className="text-brand text-sm">Edit</button>
              <button onClick={() => remove(r._id)} className="text-red-600 text-sm">Delete</button>
            </div>
          )},
        ]}
        rows={list}
      />
    </div>
  );
}
