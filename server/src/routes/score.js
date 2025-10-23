import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import User from '../models/User.js';
import Score from '../models/Score.js';

const r = Router();

r.post('/increment', authRequired, async (req,res)=>{
  const { level, delta = 1 } = req.body || {};
  const u = await User.findById(req.session.userId);
  if (!u) return res.status(404).json({ error:'Utente non trovato' });

  u.scores.total += Number(delta) || 0;
  if (level && Object.hasOwn(u.scores, level)) {
    u.scores[level] += Number(delta) || 0;
  }
  await u.save();
  res.json({ scores: u.scores });
});

r.post('/session', authRequired, async (req,res)=>{
  const { level, correct, total } = req.body || {};
  await Score.create({ user: req.session.userId, level, correct, total });
  res.json({ ok:true });
});

export default r;
