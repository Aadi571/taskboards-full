const { requireAuth } = require('../../../../../utils/auth');
const { Store } = require('../../../../../lib/store');
const { v4: uuidv4 } = require('uuid');

module.exports = function handler(req, res) {
  const payload = requireAuth(req, res);
  if (!payload) return;

  const { boardId } = req.query;
  const board = Store.boards.find(b => b.id === boardId);
  if (!board || board.userId !== payload.userId) return res.status(404).json({ error: 'Board not found' });

  if (req.method === 'GET') {
    const tasks = Store.tasks.filter(t => t.boardId === boardId);
    return res.status(200).json({ tasks });
  }

  if (req.method === 'POST') {
    const { title, description, dueDate } = req.body || {};
    if (!title) return res.status(400).json({ error: 'Title required' });
    const task = { id: uuidv4(), boardId, title, description: description || '', status: 'pending', dueDate: dueDate || null, createdAt: new Date().toISOString() };
    Store.tasks.push(task);
    return res.status(201).json({ task });
  }

  res.status(405).end();
};
