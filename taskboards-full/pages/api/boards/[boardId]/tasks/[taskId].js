const { requireAuth } = require('../../../../../../utils/auth');
const { Store } = require('../../../../../../lib/store');

module.exports = function handler(req, res) {
  const payload = requireAuth(req, res);
  if (!payload) return;

  const { boardId, taskId } = req.query;
  const board = Store.boards.find(b => b.id === boardId);
  if (!board || board.userId !== payload.userId) return res.status(404).json({ error: 'Board not found' });

  const task = Store.tasks.find(t => t.id === taskId && t.boardId === boardId);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  if (req.method === 'PUT') {
    const { title, description, status, dueDate } = req.body || {};
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;
    if (dueDate !== undefined) task.dueDate = dueDate;
    return res.status(200).json({ task });
  }

  if (req.method === 'DELETE') {
    Store.tasks = Store.tasks.filter(t => t.id !== taskId);
    return res.status(200).json({ ok: true });
  }

  res.status(405).end();
};
