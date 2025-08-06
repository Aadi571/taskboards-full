const { requireAuth } = require('../../../utils/auth');
const { Store, createBoard } = require('../../../lib/store');

module.exports = function handler(req, res) {
  const payload = requireAuth(req, res);
  if (!payload) return;

  if (req.method === 'GET') {
    const boards = Store.boards.filter(b => b.userId === payload.userId);
    return res.status(200).json({ boards });
  }

  if (req.method === 'POST') {
    const { title } = req.body || {};
    if (!title) return res.status(400).json({ error: 'Title required' });
    const board = createBoard({ userId: payload.userId, title });
    return res.status(201).json({ board });
  }

  res.status(405).end();
};
