import Link from 'next/link';
import { useContext } from 'react';
import { UserContext } from '../pages/_app';
import axios from 'axios';

export default function Navbar() {
  const { user, setUser } = useContext(UserContext);

  async function handleLogout() {
    await axios.post('/api/auth/logout');
    setUser(null);
    window.location.href = '/';
  }

  return (
    <nav className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-xl p-3 flex items-center justify-between max-w-6xl mx-auto mt-6">
      <Link href="/">
        <a className="text-xl font-semibold text-white flex items-center gap-3">
          <span className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg">TB</span>
          <span>TaskBoards</span>
        </a>
      </Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="hidden md:inline text-slate-300">Hi, {user.name}</span>
            <Link href="/dashboard"><a className="px-3 py-2 bg-primary/90 rounded-md">Dashboard</a></Link>
            <button onClick={handleLogout} className="px-3 py-2 bg-slate-700 rounded-md">Logout</button>
          </>
        ) : (
          <>
            <Link href="/"><a className="px-3 py-2 bg-transparent border border-slate-700 rounded-md">Login</a></Link>
            <Link href="/register"><a className="px-3 py-2 bg-primary rounded-md">Register</a></Link>
          </>
        )}
      </div>
    </nav>
  )
}
