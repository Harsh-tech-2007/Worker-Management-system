import express from 'express';
import cors from 'cors';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { randomUUID } from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;
const DB_PATH = join(__dirname, 'users.json');

// ── Helpers ────────────────────────────────────────────────────────────────
const readDB  = () => JSON.parse(readFileSync(DB_PATH, 'utf-8'));
const writeDB = (data) => writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

// ── Middleware ─────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Routes ─────────────────────────────────────────────────────────────────

// GET all users
app.get('/api/users', (_req, res) => {
  const users = readDB();
  res.json(users);
});

// GET single user
app.get('/api/users/:id', (req, res) => {
  const users = readDB();
  const user  = users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// POST – create user
app.post('/api/users', (req, res) => {
  const { name, email, phone, age, city } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }

  const users   = readDB();
  const newUser = { id: randomUUID(), name, email, phone: phone || '', age: Number(age) || 0, city: city || '' };
  users.push(newUser);
  writeDB(users);

  res.status(201).json(newUser);
});

// PUT – update user
app.put('/api/users/:id', (req, res) => {
  const users = readDB();
  const index = users.findIndex(u => u.id === req.params.id);

  if (index === -1) return res.status(404).json({ message: 'User not found' });

  const { name, email, phone, age, city } = req.body;
  users[index] = { ...users[index], name, email, phone, age: Number(age), city };
  writeDB(users);

  res.json(users[index]);
});

// DELETE – remove user
app.delete('/api/users/:id', (req, res) => {
  const users    = readDB();
  const filtered = users.filter(u => u.id !== req.params.id);

  if (filtered.length === users.length) {
    return res.status(404).json({ message: 'User not found' });
  }

  writeDB(filtered);
  res.json({ message: 'User deleted' });
});

// ── Start ──────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  Server running at http://localhost:${PORT}`);
});
