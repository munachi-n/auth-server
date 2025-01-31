/**
 * Auth Routes
 */
const express = require('express');
const router = express.Router();
const { generateToken } = require('./jwt');
const { authenticate, authorize } = require('./middleware');
const User = require('./models');
const { hashPassword, comparePassword } = require('./password');

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  if (User.findByEmail(email)) {
    return res.status(400).json({ error: 'Email already exists' });
  }
  const user = User.create({ username, email, password: await hashPassword(password) });
  res.json({ user });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = User.findByEmail(email);
  if (!user || !await comparePassword(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = generateToken({ id: user.id, email: user.email });
  res.json({ token });
});

router.get('/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
