import axios from 'axios';
export async function callHF(prompt,{clientKeys,model}={}){
  const key = clientKeys?.huggingface || process.env.HUGGINGFACE_API_KEY;
  if(!key) throw new Error('HuggingFace key missing');
  const m = model || 'mistralai/Mixtral-8x7B-Instruct-v0.1';
  const url = `https://api-inference.huggingface.co/models/${encodeURIComponent(m)}`;
  const resp = await axios.post(url, { inputs: prompt }, { headers:{ Authorization:`Bearer ${key}` }, timeout:60000 });
  const text = Array.isArray(resp.data) ? (resp.data[0]?.generated_text || JSON.stringify(resp.data)) : (resp.data?.generated_text || JSON.stringify(resp.data));
  return { text };
}
