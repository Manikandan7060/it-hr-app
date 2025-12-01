const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const bcrypt = require('bcrypt');

router.post('/register', async (req,res)=>{
  const { name, email, password, role } = req.body;
  const hash = await bcrypt.hash(password, 10);
  try{
    const u = await User.create({ name, email, passwordHash: hash, role: role || 'employee' });
    res.json({ ok:true, user: { id: u.id, name: u.name, email: u.email } });
  } catch(e){ res.status(400).json({ error: e.message }); }
});

router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if(!user) return res.status(401).json({ error: 'Invalid' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return res.status(401).json({ error: 'Invalid' });
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'replace_with_a_secret', { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

router.get('/me', async (req,res)=>{
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({ error: 'No token' });
  const token = auth.split(' ')[1];
  try{
    const data = jwt.verify(token, process.env.JWT_SECRET || 'replace_with_a_secret');
    const user = await User.findByPk(data.id, { attributes: ['id','name','email','role','department','designation','joiningDate'] });
    res.json(user);
  }catch(e){ res.status(401).json({ error: 'Invalid' }); }
});

module.exports = router;
