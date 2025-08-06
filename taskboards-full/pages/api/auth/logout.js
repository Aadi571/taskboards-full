const cookie = require('cookie');
module.exports = function handler(req, res) {
  res.setHeader('Set-Cookie', cookie.serialize('taskboards_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0
  }));
  res.status(200).json({ ok: true });
};
