import { Router } from 'express';
import bcrypt from 'bcrypt';
import User from '../models/User.js';

const r = Router();

r.post('/register', async (req,res)=>{
  const { username, email, password } = req.body || {};
  if (!username || !email || !password) return res.status(400).json({ error:'Dati mancanti' });

  const exists = await User.findOne({ $or:[{username},{email}] });
  if (exists) return res.status(409).json({ error:'Utente o email già esistono' });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, passwordHash });

  req.session.userId = user._id;
  res.json({ username: user.username, scores: user.scores });
});

r.post('/login', async (req,res)=>{
  const { username, password } = req.body || {};
  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ error:'Credenziali errate' });

  const ok = await (async ()=> await bcrypt.compare(password, user.passwordHash))();
  if (!ok) return res.status(401).json({ error:'Credenziali errate' });

  req.session.userId = user._id;
  res.json({ username: user.username, scores: user.scores });
});

r.post('/logout', (req,res)=>{
  req.session.destroy(()=> res.json({ ok:true }));
});

export default r;
