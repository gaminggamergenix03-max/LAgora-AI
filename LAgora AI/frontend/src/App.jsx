import React, { Suspense } from 'react'
const Chat = React.lazy(()=> import('./pages/Chat.jsx'));
export default function App(){ return (<div style={{height:'100vh'}}><Suspense fallback={<div>Loading…</div>}><Chat backend={import.meta.env.VITE_BACKEND_URL||'http://localhost:7860'} /></Suspense></div>); }
