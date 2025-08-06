const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');
const { Store, createUser } = require('../../../lib/store');
const { sign } = require('../../../utils/jwt');
const cookie = require('cookie');

module.exports = function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });

  if (Store.users.find(u => u.email === email)) return res.status(400).json({ error: 'User already exists' });

  const id = uuidv4();
  const passwordHash = bcrypt.hashSync(password, 10);
  createUser({ id, name, email, passwordHash });

  const token = sign({ userId: id, email });
  res.setHeader('Set-Cookie', cookie.serialize('taskboards_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60
  }));

  res.status(201).json({ id, name, email });
};
