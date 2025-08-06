const { requireAuth } = require('../../../utils/auth');
const { Store } = require('../../../lib/store');

module.exports = function handler(req, res) {
  const payload = requireAuth(req, res);
  if (!payload) return;

  const { id } = req.query;
  const board = Store.boards.find(b => b.id === id);
  if (!board || board.userId !== payload.userId) return res.status(404).json({ error: 'Not found' });

  if (req.method === 'PUT') {
    const { title } = req.body || {};
    if (!title) return res.status(400).json({ error: 'Title required' });
    board.title = title;
    return res.status(200).json({ board });
  }

  if (req.method === 'DELETE') {
    const ok = Store.boards.findIndex(b => b.id === id) > -1;
    if (ok) {
      Store.tasks = Store.tasks.filter(t => t.boardId !== id);
      Store.boards = Store.boards.filter(b => b.id !== id);
      return res.status(200).json({ ok: true });
    }
    return res.status(404).json({ error: 'Not found' });
  }

  res.status(405).end();
};
