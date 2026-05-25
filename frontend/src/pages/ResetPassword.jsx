import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import api from '../api/client';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const [token, setToken] = useState(params.get('token') || '');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      await api.post('/auth/reset-password', { token, password });
      setMsg('Password updated. Redirecting to login...');
      setTimeout(() => nav('/login'), 1200);
    } catch (e) { setMsg(e.response?.data?.message || 'Error'); }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form onSubmit={submit} className="bg-white shadow rounded p-6 w-full max-w-sm space-y-4">
        <h1 className="text-xl font-bold">Reset password</h1>
        <input required placeholder="Token" value={token}
          onChange={(e) => setToken(e.target.value)} className="w-full border rounded px-3 py-2" />
        <input type="password" required minLength={6} placeholder="New password" value={password}
          onChange={(e) => setPassword(e.target.value)} className="w-full border rounded px-3 py-2" />
        <button className="w-full bg-brand text-white py-2 rounded">Update password</button>
        {msg && <p className="text-sm text-slate-700">{msg}</p>}
        <Link to="/login" className="text-sm text-brand hover:underline block text-center">Back to login</Link>
      </form>
    </div>
  );
}
