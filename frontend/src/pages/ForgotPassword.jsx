import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [token, setToken] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/request-reset', { email });
      setMsg(data.message || 'Check your email');
      if (data.resetToken) setToken(data.resetToken); // demo only
    } catch (e) { setMsg(e.response?.data?.message || 'Error'); }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form onSubmit={submit} className="bg-white shadow rounded p-6 w-full max-w-sm space-y-4">
        <h1 className="text-xl font-bold">Forgot password</h1>
        <input type="email" required placeholder="Your email" value={email}
          onChange={(e) => setEmail(e.target.value)} className="w-full border rounded px-3 py-2" />
        <button className="w-full bg-brand text-white py-2 rounded">Send reset link</button>
        {msg && <p className="text-sm text-slate-700">{msg}</p>}
        {token && (
          <div className="text-xs bg-yellow-50 p-2 rounded break-all">
            Demo reset token: <code>{token}</code><br />
            <Link to={`/reset-password?token=${token}`} className="text-brand">Use it now</Link>
          </div>
        )}
        <Link to="/login" className="text-sm text-brand hover:underline block text-center">Back to login</Link>
      </form>
    </div>
  );
}
