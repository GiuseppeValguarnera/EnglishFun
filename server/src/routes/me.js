import { Router } from 'express';
import User from '../models/User.js';
import { authRequired } from '../middleware/auth.js';

const r = Router();

r.get('/', authRequired, async (req,res)=>{
  const u = await User.findById(req.session.userId);
  if (!u) return res.status(404).json({ error:'Utente non trovato' });
  res.json({ username: u.username, scores: u.scores });
});

export default r;
