import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import Friend from '../models/Friend.js';
import User from '../models/User.js';

const r = Router();

r.post('/import', authRequired, async (req,res)=>{
  const { friendUsername } = req.body || {};
  const exists = await User.findOne({ username: friendUsername });
  if (!exists) return res.status(404).json({ error:'Amico non trovato' });

  await Friend.updateOne(
    { owner: req.session.userId, friendUsername },
    { $setOnInsert: { owner: req.session.userId, friendUsername } },
    { upsert: true }
  );
  res.json({ ok:true });
});

r.get('/leaderboard', authRequired, async (req,res)=>{
  const mode = (req.query.mode || 'total');
  const limit = Math.min(200, Number(req.query.limit) || 50);
  const field = `scores.${mode}`;
  const rows = await User.find({}, { username:1, [field]:1 }).sort({ [field ]: -1 }).limit(limit);
  res.json(rows.map(u => ({ username: u.username, score: u.scores?.[mode] || 0 })));
});

r.get('/leaderboard/friends', authRequired, async (req,res)=>{
  const mode = (req.query.mode || 'total');
  const field = `scores.${mode}`;
  const fs = await Friend.find({ owner: req.session.userId });
  const names = fs.map(f => f.friendUsername);
  const rows = await User.find({ username: { $in: names } }, { username:1, [field]:1 }).sort({ [field]: -1 });
  res.json(rows.map(u => ({ username: u.username, score: u.scores?.[mode] || 0 })));
});

export default r;
