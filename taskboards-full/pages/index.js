import { useState, useContext } from 'react';
import axios from 'axios';
import { UserContext } from './_app';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Login() {
  const { user, setUser } = useContext(UserContext);
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState(null);

  if (user) {
    if (typeof window !== 'undefined') router.push('/dashboard');
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErr(null);
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      setUser(res.data);
      router.push('/dashboard');
    } catch (e) {
      setErr(e.response?.data?.error || 'Login failed');
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-12">
      <div className="bg-slate-800/60 p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold mb-4">Login to TaskBoards</h1>
        {err && <div className="bg-red-600/20 p-2 mb-3 rounded text-red-200">{err}</div>}
        <form onSubmit={handleSubmit} className="space-y-3">
          <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-3 rounded bg-slate-700" placeholder="Email" />
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="w-full p-3 rounded bg-slate-700" placeholder="Password" />
          <button className="w-full py-3 bg-primary rounded">Login</button>
        </form>
        <p className="mt-4 text-sm text-slate-300">No account? <Link href="/register"><a className="text-accent">Register here</a></Link></p>
      </div>

      <div className="mt-6 text-sm text-slate-400">
        <p><strong>Demo account:</strong> demo@taskboard.test / Demopass123</p>
      </div>
    </div>
  );
}
