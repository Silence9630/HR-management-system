import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/client';

const empty = {
  fullName: '', gender: 'male', dateOfBirth: '', email: '', phone: '', address: '',
  position: '', department: '', salary: 0, joiningDate: '',
};

export default function EmployeeForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState(empty);
  const [departments, setDepartments] = useState([]);
  const [photo, setPhoto] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    api.get('/departments').then(r => setDepartments(r.data));
    if (id) api.get(`/employees/${id}`).then(r => {
      const e = r.data;
      setForm({
        fullName: e.fullName, gender: e.gender,
        dateOfBirth: e.dateOfBirth?.slice(0, 10), email: e.email, phone: e.phone, address: e.address,
        position: e.position, department: e.department?._id || '', salary: e.salary,
        joiningDate: e.joiningDate?.slice(0, 10),
      });
    });
  }, [id]);

  async function submit(e) {
    e.preventDefault(); setErr('');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photo) fd.append('photo', photo);
      if (id) await api.put(`/employees/${id}`, fd);
      else    await api.post('/employees', fd);
      nav('/employees');
    } catch (e) { setErr(e.response?.data?.message || 'Save failed'); }
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">{id ? 'Edit' : 'Add'} employee</h1>
      {err && <div className="bg-red-50 text-red-700 p-2 rounded mb-3 text-sm">{err}</div>}
      <form onSubmit={submit} className="bg-white p-6 rounded shadow grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="text-sm">Full name<input required value={form.fullName} onChange={set('fullName')} className="mt-1 w-full border rounded px-3 py-2" /></label>
        <label className="text-sm">Gender
          <select value={form.gender} onChange={set('gender')} className="mt-1 w-full border rounded px-3 py-2">
            <option value="male">Male</option><option value="female">Female</option><option value="other">Other</option>
          </select>
        </label>
        <label className="text-sm">Date of birth<input type="date" required value={form.dateOfBirth} onChange={set('dateOfBirth')} className="mt-1 w-full border rounded px-3 py-2" /></label>
        <label className="text-sm">Email<input type="email" required value={form.email} onChange={set('email')} className="mt-1 w-full border rounded px-3 py-2" /></label>
        <label className="text-sm">Phone<input required value={form.phone} onChange={set('phone')} className="mt-1 w-full border rounded px-3 py-2" /></label>
        <label className="text-sm">Address<input value={form.address} onChange={set('address')} className="mt-1 w-full border rounded px-3 py-2" /></label>
        <label className="text-sm">Position<input required value={form.position} onChange={set('position')} className="mt-1 w-full border rounded px-3 py-2" /></label>
        <label className="text-sm">Department
          <select required value={form.department} onChange={set('department')} className="mt-1 w-full border rounded px-3 py-2">
            <option value="">Select…</option>
            {departments.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
          </select>
        </label>
        <label className="text-sm">Salary<input type="number" required min="0" value={form.salary} onChange={set('salary')} className="mt-1 w-full border rounded px-3 py-2" /></label>
        <label className="text-sm">Joining date<input type="date" required value={form.joiningDate} onChange={set('joiningDate')} className="mt-1 w-full border rounded px-3 py-2" /></label>
        <label className="text-sm md:col-span-2">Profile photo
          <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} className="mt-1 w-full" />
        </label>
        <div className="md:col-span-2 flex gap-2 justify-end">
          <button type="button" onClick={() => nav('/employees')} className="px-4 py-2 rounded border">Cancel</button>
          <button className="px-4 py-2 rounded bg-brand text-white">{id ? 'Update' : 'Create'}</button>
        </div>
      </form>
    </div>
  );
}
