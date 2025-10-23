import { Router } from 'express';
import Question from '../models/Question.js';
import { authRequired } from '../middleware/auth.js';


const r = Router();

// GET /api/questions?level=Beginner&limit=10
r.get('/', authRequired, async (req,res)=>{
  const level = req.query.level;
  const limit = Math.max(1, Math.min(10, Number(req.query.limit) || 10));

  const query = level ? { level } : {};
  const total = await Question.countDocuments(query);
  const size = Math.min(limit, total);
  if (size === 0) return res.json([]);

  const out = await Question.aggregate([{ $match: query }, { $sample: { size } }]);
  res.json(out);
});

export default r;
