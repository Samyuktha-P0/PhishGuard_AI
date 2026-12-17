import { Router } from 'express';
import db from '../config/db.js';
import { requireAuth } from '../middleware/auth.js';
import { hashPassword, signAuthToken, verifyPassword } from '../utils/security.js';

const router = Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatUserResponse(row) {
  return {
    id: row.id,
    username: row.username,
    email: row.email,
    age: row.age,
    profession: row.profession,
    createdAt: row.created_at,
  };
}

router.post('/signup', (req, res) => {
  const { username, email, age, profession, password, confirmPassword } = req.body || {};

  const cleanUsername = String(username || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanProfession = String(profession || '').trim();
  const parsedAge = Number(age);

  if (cleanUsername.length < 2 || cleanUsername.length > 32) {
    return res.status(400).json({ error: 'Username must be between 2 and 32 characters.' });
  }

  if (!EMAIL_REGEX.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid user email ID.' });
  }

  if (!Number.isInteger(parsedAge) || parsedAge < 13 || parsedAge > 120) {
    return res.status(400).json({ error: 'Please enter a valid age between 13 and 120.' });
  }

  if (cleanProfession.length < 2 || cleanProfession.length > 60) {
    return res.status(400).json({ error: 'Please enter your profession (2-60 characters).' });
  }

  if (!password || String(password).length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ error: 'Password and confirm password do not match.' });
  }

  const usernameLower = cleanUsername.toLowerCase();
  const existing = db
    .prepare('SELECT id, email, username_lower FROM users WHERE email = ? OR username_lower = ?')
    .get(cleanEmail, usernameLower);

  if (existing) {
    if (existing.email === cleanEmail) {
      return res.status(409).json({ error: 'An account with this email ID already exists.' });
    }
    return res.status(409).json({ error: 'This username is already taken. Please choose another.' });
  }

  const passwordHash = hashPassword(String(password));
  const createdAt = new Date().toISOString();

  const insertResult = db
    .prepare(
      `INSERT INTO users (username, username_lower, email, age, profession, password_hash, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(cleanUsername, usernameLower, cleanEmail, parsedAge, cleanProfession, passwordHash, createdAt);

  const createdUser = db
    .prepare('SELECT id, username, email, age, profession, created_at FROM users WHERE id = ?')
    .get(insertResult.lastInsertRowid);

  const token = signAuthToken(createdUser);

  return res.status(201).json({
    token,
    user: formatUserResponse(createdUser),
  });
});

router.post('/signin', (req, res) => {
  const { username, email, password } = req.body || {};

  const cleanUsername = String(username || '').trim().toLowerCase();
  const cleanEmail = String(email || '').trim().toLowerCase();

  if (!cleanUsername || !cleanEmail || !password) {
    return res.status(400).json({
      error: 'Please enter your username, email ID, and password.',
    });
  }

  const user = db
    .prepare(
      `SELECT id, username, email, age, profession, password_hash, created_at
       FROM users
       WHERE username_lower = ? AND email = ?`
    )
    .get(cleanUsername, cleanEmail);

  if (!user || !verifyPassword(String(password), user.password_hash)) {
    return res.status(401).json({
      error: 'Invalid username, email ID, or password.',
    });
  }

  const token = signAuthToken(user);

  return res.json({
    token,
    user: formatUserResponse(user),
  });
});

router.get('/me', requireAuth, (req, res) => {
  return res.json({ user: formatUserResponse(req.user) });
});

export default router;
