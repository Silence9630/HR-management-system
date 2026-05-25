import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, loading } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault(); setErr('');
    try { await login(form.email.trim(), form.password); nav('/'); }
    catch (e) { setErr(e.response?.data?.message || 'Login failed'); }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form onSubmit={submit} className="bg-white shadow rounded p-6 w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-brand">SmartTech HRMS</h1>
        <p className="text-sm text-slate-600">Sign in to your account</p>
        {err && <div className="bg-red-50 text-red-700 text-sm p-2 rounded">{err}</div>}
        <input type="email" required placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border rounded px-3 py-2" />
        <input type="password" required placeholder="Password" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border rounded px-3 py-2" />
        <button disabled={loading} className="w-full bg-brand text-white py-2 rounded hover:bg-brand-dark">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
        <div className="flex justify-between text-sm">
          <Link to="/register" className="text-brand hover:underline">Create account</Link>
          <Link to="/forgot-password" className="text-brand hover:underline">Forgot password?</Link>
        </div>
      </form>
    </div>
  );
}
