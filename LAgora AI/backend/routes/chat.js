import express from 'express';
import { getCache, setCache, cacheKeyFromPrompt } from '../utils/cache.js';
import { runWithFallback } from '../utils/fallback.js';
import { buildProviderOrder, singleProvider } from '../services/providers/index.js';

const router = express.Router();

router.post('/', async (req,res,next)=>{
  try{
    const { prompt, preferredModel, clientKeys } = req.body || {};
    if(!prompt) return res.status(400).json({ error:'missing_prompt' });
    const ck = cacheKeyFromPrompt(preferredModel || 'auto', prompt);
    const cached = getCache(ck);
    if(cached) return res.json({ cached:true, ...cached });
    const order = buildProviderOrder(preferredModel);
    const result = await runWithFallback(order, prompt, { clientKeys });
    setCache(ck, result, Number(process.env.CACHE_TTL_SECONDS || 1800));
    res.json({ cached:false, ...result });
  }catch(err){ next(err); }
});

router.post('/compare', async (req,res,next)=>{
  try{
    const { prompt, models=[], clientKeys } = req.body || {};
    if(!prompt || !models.length) return res.status(400).json({ error:'missing_prompt_or_models' });
    const tasks = models.map(m => singleProvider(m, clientKeys)(prompt));
    const results = await Promise.allSettled(tasks);
    res.json(results.map((r,i)=> (r.status==='fulfilled' ? { model:models[i], ...r.value } : { model:models[i], error:String(r.reason) })));
  }catch(err){ next(err); }
});

export default router;
