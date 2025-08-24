import express from 'express';
import { getCache, setCache } from '../utils/cache.js';
const router = express.Router();

router.get('/', async (req,res)=>{
  const ck = 'news::demo';
  const c = getCache(ck);
  if(c) return res.json({ cached:true, items:c });
  const items = [
    { id:'1', title:'Breakthrough in Renewable Energy', category:'Science', time:'2h ago' },
    { id:'2', title:'Study: Mental Health & Students', category:'Health', time:'6h ago' },
    { id:'3', title:'University launches AI lab', category:'Education', time:'1d ago' }
  ];
  setCache(ck, items, 1800);
  res.json({ cached:false, items });
});

export default router;
