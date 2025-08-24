import NodeCache from 'node-cache';
const ttl = Number(process.env.CACHE_TTL_SECONDS || 1800);
export const cache = new NodeCache();
export function getCache(key){ return cache.get(key); }
export function setCache(key, value, ttlSec = ttl){ cache.set(key, value, ttlSec); }
export function cacheKeyFromPrompt(model, prompt){ return `${model}::${(prompt||'').trim().toLowerCase().replace(/\s+/g,' ')}`; }
