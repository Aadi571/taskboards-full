import { useRouter } from 'next/router';
import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../_app';
import axios from 'axios';
import Link from 'next/link';

export default function BoardPage() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useContext(UserContext);
  const [board, setBoard] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [due, setDue] = useState('');

  useEffect(() => {
    if (!id || !user) return;
    loadBoard();
    loadTasks();
  }, [id, user]);

  async function loadBoard() {
    const res = await axios.get('/api/boards');
    const b = res.data.boards.find(x=>x.id === id);
    setBoard(b);
  }

  async function loadTasks() {
    const res = await axios.get(`/api/boards/${id}/tasks`);
    setTasks(res.data.tasks);
  }

  async function createTask(e) {
    e.preventDefault();
    if (!title) return;
    await axios.post(`/api/boards/${id}/tasks`, { title, description: desc, dueDate: due || null });
    setTitle(''); setDesc(''); setDue('');
    loadTasks();
  }

  async function toggleTask(t) {
    const newStatus = t.status === 'pending' ? 'completed' : 'pending';
    await axios.put(`/api/boards/${id}/tasks/${t.id}`, { status: newStatus });
    loadTasks();
  }

  async function deleteTask(taskId) {
    if (!confirm('Delete task?')) return;
    await axios.delete(`/api/boards/${id}/tasks/${taskId}`);
    loadTasks();
  }

  if (!user) {
    if (typeof window !== 'undefined') router.push('/');
    return null;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{board?.title || 'Board'}</h2>
        <Link href="/dashboard"><a className="text-sm text-slate-400">← Back to boards</a></Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="bg-slate-800/50 p-4 rounded">
            <h3 className="font-semibold mb-2">Tasks</h3>
            <div className="space-y-3">
              {tasks.map(t => (
                <div key={t.id} className="bg-slate-700/50 p-3 rounded flex items-start justify-between">
                  <div>
                    <div className={`font-medium ${t.status === 'completed' ? 'line-through text-slate-400' : ''}`}>{t.title}</div>
                    {t.description && <div className="text-sm text-slate-300">{t.description}</div>}
                    {t.dueDate && <div className="text-xs text-slate-400 mt-1">Due: {new Date(t.dueDate).toLocaleDateString()}</div>}
                  </div>
                  <div className="flex flex-col gap-2 items-end">
                    <button onClick={()=>toggleTask(t)} className="px-2 py-1 rounded bg-accent/10">{t.status === 'pending' ? 'Mark done' : 'Mark pending'}</button>
                    <button onClick={()=>deleteTask(t.id)} className="px-2 py-1 rounded bg-red-600/30">Delete</button>
                  </div>
                </div>
              ))}
              {tasks.length === 0 && <div className="text-sm text-slate-400">No tasks yet. Add one!</div>}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-slate-800/50 p-4 rounded">
            <h3 className="font-semibold mb-2">Add Task</h3>
            <form onSubmit={createTask} className="space-y-2">
              <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task title" className="w-full p-2 rounded bg-slate-700" />
              <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description (optional)" className="w-full p-2 rounded bg-slate-700" />
              <input value={due} onChange={e=>setDue(e.target.value)} type="date" className="w-full p-2 rounded bg-slate-700" />
              <button className="w-full py-2 bg-primary rounded">Add Task</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
