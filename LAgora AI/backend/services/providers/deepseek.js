import axios from 'axios';
export async function callDeepSeek(prompt,{clientKeys}={}){
  const key = clientKeys?.deepseek || process.env.DEEPSEEK_API_KEY;
  if(!key) throw new Error('DeepSeek key missing');
  // Placeholder endpoint; update with real DeepSeek API when available
  const url = 'https://api.deepseek.com/v1/chat/completions';
  const resp = await axios.post(url, { model:'deepseek-chat', messages:[{ role:'user', content: prompt }] }, { headers:{ Authorization:`Bearer ${key}` } });
  return { text: resp.data?.choices?.[0]?.message?.content || '(no output)' };
}
