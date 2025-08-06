import { useContext, useEffect, useState } from 'react';
import { UserContext } from './_app';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { formatDistanceToNow } from 'date-fns';

export default function Dashboard() {
  const { user } = useContext(UserContext);
  const router = useRouter();
  const [boards, setBoards] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      return;
    }
    loadBoards();
  }, [user]);

  async function loadBoards() {
    try {
      const res = await axios.get('/api/boards');
      setBoards(res.data.boards);
    } catch (e) {
      console.error(e);
    }
  }

  if (!user) {
    if (typeof window !== 'undefined') router.push('/');
    return null;
  }

  async function createBoard(e) {
    e.preventDefault();
    setError(null);
    if (!title) return setError('Title required');
    try {
      await axios.post('/api/boards', { title });
      setTitle('');
      loadBoards();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not create');
    }
  }

  async function deleteBoard(id) {
    if (!confirm('Delete this board?')) return;
    await axios.delete(`/api/boards/${id}`);
    loadBoards();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Your Boards</h2>
        <div className="text-sm text-slate-400">Welcome back, <strong>{user.name}</strong></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {boards.map(b => (
          <div key={b.id} className="bg-slate-800/50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{b.title}</h3>
              <div className="flex gap-2">
                <Link href={`/boards/${b.id}`}><a className="px-2 py-1 bg-accent/10 rounded">Open</a></Link>
                <button onClick={()=>deleteBoard(b.id)} className="px-2 py-1 bg-red-600/30 rounded">Delete</button>
              </div>
            </div>
            <div className="mt-2 text-sm text-slate-400">Created {formatDistanceToNow(new Date(b.createdAt))} ago</div>
          </div>
        ))}
        <div className="bg-slate-800/40 p-4 rounded-lg flex flex-col justify-center">
          <form onSubmit={createBoard} className="space-y-2">
            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New board title" className="w-full p-2 rounded bg-slate-700"/>
            <button className="w-full py-2 bg-primary rounded">Create Board</button>
            {error && <div className="text-red-300 text-sm">{error}</div>}
          </form>
        </div>
      </div>
    </div>
  );
}
