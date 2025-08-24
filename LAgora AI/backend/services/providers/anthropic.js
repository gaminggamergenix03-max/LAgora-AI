import axios from 'axios';
export async function callAnthropic(prompt,{clientKeys}={}){
  const key = clientKeys?.anthropic || process.env.ANTHROPIC_API_KEY;
  if(!key) throw new Error('Anthropic key missing');
  const url = 'https://api.anthropic.com/v1/messages';
  const resp = await axios.post(url, { model:'claude-3-haiku-20240307', max_tokens:512, messages:[{ role:'user', content: prompt }] }, { headers:{ 'x-api-key': key, 'anthropic-version':'2023-06-01' } });
  const text = resp.data?.content?.[0]?.text || '(no output)';
  return { text };
}
