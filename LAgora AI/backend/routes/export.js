import express from 'express';
import PDFDocument from 'pdfkit';
import { Document, Packer, Paragraph, TextRun } from 'docx';
import fs from 'fs';
import { randomBytes } from 'crypto';
const router = express.Router();

router.post('/pdf', async (req,res)=>{
  const { content='' } = req.body || {};
  const id = randomBytes(6).toString('hex');
  const tmp = `/tmp/lagora-${id}.pdf`;
  const doc = new PDFDocument({ margin: 40 });
  const stream = fs.createWriteStream(tmp);
  doc.pipe(stream);
  doc.fontSize(18).text('LAgora AI Export', { underline:true });
  doc.moveDown().fontSize(12).text(content);
  doc.end();
  stream.on('finish', ()=> res.download(tmp, 'lagora-export.pdf', ()=> fs.unlink(tmp, ()=>{})));
});

router.post('/docx', async (req,res)=>{
  const { content='' } = req.body || {};
  const doc = new Document({ sections:[{ children: [ new Paragraph({ children:[ new TextRun({ text:'LAgora AI Export', bold:true }), new TextRun({ text:'\n'+content }) ] }) ] }] });
  const buf = await Packer.toBuffer(doc);
  res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  res.setHeader('Content-Disposition','attachment; filename="lagora-export.docx"');
  res.send(Buffer.from(buf));
});

export default router;
