const { getTokenFromReq } = require('../utils/auth');
const { verify } = require('../utils/jwt');
const { Store } = require('../../lib/store');

module.exports = function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  const cookieHeader = req.headers.cookie || '';
  const token = getTokenFromReq(req);
  if (!token) return res.status(200).json({ user: null });

  const payload = verify(token);
  if (!payload) return res.status(200).json({ user: null });

  const user = Store.users.find(u => u.id === payload.userId);
  if (!user) return res.status(200).json({ user: null });

  res.status(200).json({ user: { id: user.id, name: user.name, email: user.email } });
};
