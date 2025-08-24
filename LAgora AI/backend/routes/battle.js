import express from 'express';
import { singleProvider } from '../services/providers/index.js';
const router = express.Router();

router.post('/', async (req,res,next)=>{
  try{
    const { prompt, a, b, clientKeys } = req.body || {};
    if(!prompt || !a || !b) return res.status(400).json({ error:'missing_prompt_or_models' });
    const [ra, rb] = await Promise.all([ singleProvider(a, clientKeys)(prompt), singleProvider(b, clientKeys)(prompt) ]);
    res.json({ a:{ model:a, ...ra }, b:{ model:b, ...rb } });
  }catch(err){ next(err); }
});

export default router;
