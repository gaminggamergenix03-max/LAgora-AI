import axios from 'axios';
export async function callOpenAI(prompt,{clientKeys}={}){
  const key = clientKeys?.openai || process.env.OPENAI_API_KEY;
  if(!key) throw new Error('OpenAI key missing');
  const url = 'https://api.openai.com/v1/chat/completions';
  const resp = await axios.post(url, { model:'gpt-3.5-turbo', messages:[{ role:'user', content: prompt }] }, { headers:{ Authorization:`Bearer ${key}` } });
  return { text: resp.data?.choices?.[0]?.message?.content || '(no output)' };
}
