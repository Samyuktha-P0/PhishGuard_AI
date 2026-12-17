import db from '../config/db.js';
import { verifyAuthToken } from '../utils/security.js';

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return res.status(401).json({ error: 'Authentication required. Please sign in.' });
  }

  try {
    const payload = verifyAuthToken(token);
    const user = db
      .prepare(
        'SELECT id, username, email, age, profession, created_at FROM users WHERE id = ?'
      )
      .get(payload.sub);

    if (!user) {
      return res.status(401).json({ error: 'User account not found. Please sign in again.' });
    }

    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session. Please sign in again.' });
  }
}
