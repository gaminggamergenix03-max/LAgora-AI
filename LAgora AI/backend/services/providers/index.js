import { callAnthropic } from './anthropic.js';
import { callHF } from './huggingface.js';
import { callOpenAI } from './openai.js';
import { callDeepSeek } from './deepseek.js';
import { callGamma } from './gamma.js';

export function buildProviderOrder(preferred){
  const claude = { name:'claude', call:(p,opts)=> callAnthropic(p,opts) };
  const llama = { name:'llama3', call:(p,opts)=> callHF(p,{...opts, model:'meta-llama/Meta-Llama-3-8B-Instruct'}) };
  const mixtral = { name:'mixtral', call:(p,opts)=> callHF(p,{...opts, model:'mistralai/Mixtral-8x7B-Instruct-v0.1'}) };
  const mistral = { name:'mistral', call:(p,opts)=> callHF(p,{...opts, model:'mistralai/Mistral-7B-Instruct-v0.2'}) };
  const openai = { name:'openai', call:(p,opts)=> callOpenAI(p,opts) };
  const deepseek = { name:'deepseek', call:(p,opts)=> callDeepSeek(p,opts) };
  const gamma = { name:'gamma', call:(p,opts)=> callGamma(p,opts) };

  const map = {
    'claude':[claude,llama,mixtral,mistral,openai,deepseek,gamma],
    'llama3':[llama,mixtral,mistral,claude,openai,deepseek,gamma],
    'mixtral':[mixtral,mistral,llama,claude,openai,deepseek,gamma],
    'mistral':[mistral,mixtral,llama,claude,openai,deepseek,gamma],
    'openai':[openai,claude,llama,mixtral,mistral,deepseek,gamma],
    'deepseek':[deepseek,mixtral,llama,mistral,claude,openai,gamma],
    'gamma':[gamma,mixtral,llama,mistral,claude,openai,deepseek],
    'auto':[claude,llama,mixtral,mistral,openai,deepseek,gamma]
  };
  return map[(preferred||'auto').toLowerCase()] || map.auto;
}

export function singleProvider(model, clientKeys){
  const m = (model||'').toLowerCase();
  return async (prompt)=>{
    switch(m){
      case 'claude': return callAnthropic(prompt,{clientKeys});
      case 'llama3': return callHF(prompt,{clientKeys, model:'meta-llama/Meta-Llama-3-8B-Instruct'});
      case 'mixtral': return callHF(prompt,{clientKeys, model:'mistralai/Mixtral-8x7B-Instruct-v0.1'});
      case 'mistral': return callHF(prompt,{clientKeys, model:'mistralai/Mistral-7B-Instruct-v0.2'});
      case 'openai': return callOpenAI(prompt,{clientKeys});
      case 'deepseek': return callDeepSeek(prompt,{clientKeys});
      case 'gamma': return callGamma(prompt,{clientKeys});
      default: return callAnthropic(prompt,{clientKeys});
    }
  };
}
