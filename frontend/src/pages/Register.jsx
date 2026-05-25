import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault(); setErr('');
    try { await register(form.name.trim(), form.email.trim(), form.password); nav('/'); }
    catch (e) { setErr(e.response?.data?.message || 'Registration failed'); }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form onSubmit={submit} className="bg-white shadow rounded p-6 w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-brand">Create account</h1>
        {err && <div className="bg-red-50 text-red-700 text-sm p-2 rounded">{err}</div>}
        <input required placeholder="Full name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border rounded px-3 py-2" />
        <input type="email" required placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border rounded px-3 py-2" />
        <input type="password" required minLength={6} placeholder="Password (min 6)" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border rounded px-3 py-2" />
        <button className="w-full bg-brand text-white py-2 rounded hover:bg-brand-dark">Register</button>
        <Link to="/login" className="text-sm text-brand hover:underline block text-center">Already have an account?</Link>
      </form>
    </div>
  );
}
