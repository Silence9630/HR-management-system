import { useEffect, useState } from 'react';
import api from '../api/client';
import DataTable from '../components/DataTable';

export default function Users() {
  const [list, setList] = useState([]);
  async function load() { setList((await api.get('/users')).data); }
  useEffect(() => { load(); }, []);

  async function changeRole(id, role) {
    await api.patch(`/users/${id}/role`, { role }); load();
  }
  async function remove(id) {
    if (!confirm('Delete this user?')) return;
    await api.delete(`/users/${id}`); load();
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Users & permissions</h1>
      <DataTable
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'role', label: 'Role', render: (r) => (
            <select value={r.role} onChange={(e) => changeRole(r._id, e.target.value)} className="border rounded px-2 py-1">
              <option value="admin">admin</option><option value="hr">hr</option><option value="employee">employee</option>
            </select>
          ) },
          { key: 'createdAt', label: 'Created', render: (r) => new Date(r.createdAt).toLocaleDateString() },
          { key: 'actions', label: '', render: (r) => <button onClick={() => remove(r._id)} className="text-red-600 text-sm">Delete</button> },
        ]}
        rows={list}
      />
    </div>
  );
}
