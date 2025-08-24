export async function runWithFallback(providers, prompt, opts={}){
  const errors = [];
  for(const p of providers){
    try {
      const res = await p.call(prompt, opts);
      if(res && res.text) return { provider: p.name, text: res.text };
    } catch(e){
      errors.push({ provider: p.name, message: e?.response?.data || e.message || String(e) });
    }
  }
  const err = new Error('All providers failed');
  err.details = errors;
  throw err;
}
