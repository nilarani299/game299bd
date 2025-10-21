const express = require('express');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require('dotenv').config();

const prisma = new PrismaClient();
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials: true }));

app.post('/api/auth/login', async (req,res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if(!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '1h' });
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax' });
  res.json({ message: 'ok' });
});

function authMiddleware(req,res,next){
  const token = req.cookies.token || (req.headers.authorization && req.headers.authorization.split(' ')[1]);
  if(!token) return res.status(401).send('Unauthorized');
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'devsecret');
    req.user = payload;
    next();
  }catch(e){ return res.status(401).send('Unauthorized'); }
}

app.get('/api/me', authMiddleware, async (req,res) => {
  const u = await prisma.user.findUnique({ where: { id: req.user.userId }, select: { id:true, email:true, name:true, role:true, balance:true } });
  res.json(u);
});

app.get('/api/settings', async (req,res) => {
  let s = await prisma.setting.findFirst();
  if(!s) s = await prisma.setting.create({ data: {} });
  res.json(s);
});

const port = process.env.PORT || 4000;
app.listen(port, ()=> console.log('Backend running on', port));
