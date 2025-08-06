const bcrypt = require('bcryptjs');
const { Store } = require('../../../lib/store');
const { sign } = require('../../../utils/jwt');
const cookie = require('cookie');

module.exports = function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });

  const user = Store.users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const token = sign({ userId: user.id, email: user.email });
  res.setHeader('Set-Cookie', cookie.serialize('taskboards_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60
  }));

  res.status(200).json({ id: user.id, name: user.name, email: user.email });
};
