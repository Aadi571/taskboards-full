const initDemo = require('../../../lib/init-demo');
module.exports = async function handler(req, res) {
  await initDemo();
  res.status(200).json({ ok: true });
}
