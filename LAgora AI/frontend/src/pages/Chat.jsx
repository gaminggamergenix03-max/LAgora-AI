import React, { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
export default function Chat({ backend }){
  const [model,setModel]=useState('claude')
  const [messages,setMessages]=useState(()=> JSON.parse(localStorage.getItem('lagora_msgs')||'[]'))
  const [text,setText]=useState('')
  useEffect(()=> localStorage.setItem('lagora_msgs', JSON.stringify(messages)), [messages])
  useEffect(()=>{ fetch(`${backend}/api/news`).then(r=>r.json()).then(d=>{ const el=document.getElementById('news'); if(el) el.innerText = (d.items||[]).map(i=>i.title).join('\n');}).catch(()=>{}); },[])
  async function send(){
    if(!text.trim()) return;
    setMessages(m=>[...m,{role:'user',text}]);
    const body = { prompt:text, preferredModel:model, clientKeys: JSON.parse(localStorage.getItem('lagora_client_keys')||'{}') };
    setText('');
    try{ const r=await fetch(`${backend}/api/chat`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }); const d=await r.json(); setMessages(m=>[...m,{role:'assistant',text:d.text||d.error||JSON.stringify(d)}]); }catch(e){ setMessages(m=>[...m,{role:'assistant',text:'Server error'}]); }
  }
  return (<div style={{display:'grid',gridTemplateColumns:'320px 1fr 360px',gap:16,padding:16}}>
    <aside style={{background:'#111',padding:12,borderRadius:10,color:'#ddd'}}>
      <h2>LAgora AI</h2>
      <div><select value={model} onChange={e=>setModel(e.target.value)}><option value='claude'>Claude</option><option value='llama3'>LLaMA3</option><option value='mixtral'>Mixtral</option><option value='mistral'>Mistral</option><option value='openai'>OpenAI</option><option value='deepseek'>DeepSeek</option><option value='gamma'>Gamma (stub)</option></select></div>
      <h3>History</h3>{messages.slice().reverse().map((m,i)=>(<div key={i} style={{padding:8,background:'#0f1620',borderRadius:8,marginBottom:8}}>{m.role==='user'? 'You:':'AI:'} {m.text||m}</div>))}
    </aside>
    <main style={{background:'#0b0f13',padding:12,borderRadius:10,color:'#e6eef8'}}>
      <div style={{minHeight:400,overflow:'auto'}}>{messages.map((m,i)=>(<div key={i} style={{marginBottom:10}}><b>{m.role}</b><div style={{background:m.role==='user'?'#8d5ef6':'#0f1620',padding:10,borderRadius:8}}>{m.role==='assistant'?<ReactMarkdown>{m.text}</ReactMarkdown>:m.text}</div></div>))}</div>
      <div style={{display:'flex',gap:8}}><textarea value={text} onChange={e=>setText(e.target.value)} style={{flex:1}} rows={3}></textarea><button onClick={send} style={{background:'#8d5ef6',color:'#fff',border:'none',padding:'10px 14px',borderRadius:8}}>Send</button></div>
    </main>
    <aside style={{background:'#111',padding:12,borderRadius:10,color:'#ddd'}}>
      <div><h3>Study Buddy</h3><p>Generate quick quizzes and practice.</p><button style={{background:'#8d5ef6',color:'#fff',border:0,padding:8,borderRadius:8}}>Generate Quiz</button></div>
      <div style={{marginTop:20}}><h3>News</h3><pre id='news' style={{whiteSpace:'pre-wrap'}}></pre></div>
      <div style={{marginTop:20}}><h3>Notes</h3><textarea rows={6} style={{width:'100%'}} onBlur={e=>localStorage.setItem('lagora_note', e.target.value)} defaultValue={localStorage.getItem('lagora_note')||''}></textarea></div>
    </aside>
  </div>);
}
