import { useEffect, useState } from 'react';
import api from '../api/client';
import DataTable from '../components/DataTable';
import { useAuth } from '../context/AuthContext';

const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Payroll() {
  const { user } = useAuth();
  const isStaff = ['admin','hr'].includes(user.role);
  const [list, setList] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ employee: '', month: new Date().getMonth() + 1, year: new Date().getFullYear(), basicSalary: '', overtime: 0, allowances: 0, bonus: 0, taxDeduction: 0, otherDeductions: 0 });

  async function load() {
    if (isStaff) {
      setList((await api.get('/payroll')).data);
      setEmployees((await api.get('/employees')).data);
    } else {
      setList((await api.get('/payroll/me')).data);
    }
  }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  async function submit(e) {
    e.preventDefault();
    try { await api.post('/payroll', form); load(); }
    catch (e) { alert(e.response?.data?.message || 'Error'); }
  }

  function download(id) {
    const token = localStorage.getItem('hrms_token');
    // Open with token via fetch -> blob to keep auth header
    fetch(`${apiBase}/payroll/${id}/payslip`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.blob())
      .then(b => {
        const url = URL.createObjectURL(b);
        const a = document.createElement('a'); a.href = url; a.download = `payslip-${id}.pdf`; a.click();
        URL.revokeObjectURL(url);
      });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Payroll</h1>

      {isStaff && (
        <form onSubmit={submit} className="bg-white p-4 rounded shadow grid grid-cols-2 md:grid-cols-4 gap-2">
          <select required value={form.employee} onChange={(e) => setForm({ ...form, employee: e.target.value })} className="border rounded px-3 py-2 col-span-2">
            <option value="">Select employee…</option>
            {employees.map(e => <option key={e._id} value={e._id}>{e.fullName}</option>)}
          </select>
          <input type="number" min="1" max="12" placeholder="Month" value={form.month} onChange={(e) => setForm({ ...form, month: Number(e.target.value) })} className="border rounded px-3 py-2" />
          <input type="number" placeholder="Year" value={form.year} onChange={(e) => setForm({ ...form, year: Number(e.target.value) })} className="border rounded px-3 py-2" />
          <input type="number" placeholder="Basic salary (blank = use profile)" value={form.basicSalary} onChange={(e) => setForm({ ...form, basicSalary: e.target.value })} className="border rounded px-3 py-2 col-span-2" />
          <input type="number" placeholder="Overtime" value={form.overtime} onChange={(e) => setForm({ ...form, overtime: Number(e.target.value) })} className="border rounded px-3 py-2" />
          <input type="number" placeholder="Allowances" value={form.allowances} onChange={(e) => setForm({ ...form, allowances: Number(e.target.value) })} className="border rounded px-3 py-2" />
          <input type="number" placeholder="Bonus" value={form.bonus} onChange={(e) => setForm({ ...form, bonus: Number(e.target.value) })} className="border rounded px-3 py-2" />
          <input type="number" placeholder="Tax deduction" value={form.taxDeduction} onChange={(e) => setForm({ ...form, taxDeduction: Number(e.target.value) })} className="border rounded px-3 py-2" />
          <input type="number" placeholder="Other deductions" value={form.otherDeductions} onChange={(e) => setForm({ ...form, otherDeductions: Number(e.target.value) })} className="border rounded px-3 py-2" />
          <button className="bg-brand text-white py-2 rounded col-span-2 md:col-span-4">Generate / Update payroll</button>
        </form>
      )}

      <DataTable
        columns={[
          { key: 'employee', label: 'Employee', render: (r) => r.employee?.fullName || '-' },
          { key: 'period', label: 'Period', render: (r) => `${r.month}/${r.year}` },
          { key: 'basicSalary', label: 'Basic' },
          { key: 'netPay', label: 'Net pay' },
          { key: 'actions', label: '', render: (r) => <button onClick={() => download(r._id)} className="text-brand text-sm">Download payslip</button> },
        ]}
        rows={list}
      />
    </div>
  );
}
