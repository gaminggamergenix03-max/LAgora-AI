import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';

import chatRouter from './routes/chat.js';
import battleRouter from './routes/battle.js';
import newsRouter from './routes/news.js';
import exportRouter from './routes/export.js';
import { limiter } from './utils/rateLimit.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 7860;
const allow = process.env.ALLOW_ORIGIN || '*';

app.use(cors({ origin: allow, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));

app.get('/health', (req,res)=> res.json({ ok:true, time: new Date().toISOString() }));

app.use(limiter);
app.use('/api/chat', chatRouter);
app.use('/api/battle', battleRouter);
app.use('/api/news', newsRouter);
app.use('/api/export', exportRouter);

app.use((err,req,res,next)=> {
  console.error('Unhandled error:', err?.message || err);
  res.status(500).json({ error: 'server_error', message: err?.message || 'Unknown error' });
});

app.listen(PORT, ()=> console.log(`LAgora backend listening on :${PORT}`));
