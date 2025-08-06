const { verify } = require('./jwt');
const cookie = require('cookie');

function getTokenFromReq(req) {
  const header = req.headers.cookie;
  if (!header) return null;
  const cookies = cookie.parse(header || '');
  return cookies['taskboards_token'] || null;
}

function requireAuth(req, res) {
  const token = getTokenFromReq(req);
  if (!token) {
    res.status(401).json({ error: 'Not authenticated' });
    return null;
  }
  const payload = verify(token);
  if (!payload) {
    res.status(401).json({ error: 'Invalid token' });
    return null;
  }
  return payload; // contains userId, email etc.
}

module.exports = { getTokenFromReq, requireAuth };
