const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { Leave } = require('../models');

router.post('/apply', auth, async (req,res)=>{
  const { leaveType, startDate, endDate, halfDay, reason } = req.body;
  const l = await Leave.create({ userId: req.user.id, leaveType, startDate, endDate, halfDay, reason });
  res.json({ ok:true, leave: l });
});

router.get('/my', auth, async (req,res)=>{
  const list = await Leave.findAll({ where: { userId: req.user.id } });
  res.json(list);
});

router.post('/:id/approve', auth, async (req,res)=>{
  if(!['admin','superadmin'].includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
  const id = req.params.id;
  const l = await Leave.findByPk(id);
  if(!l) return res.status(404).json({ error: 'Not found' });
  l.status = 'APPROVED';
  await l.save();
  res.json({ ok:true, leave: l });
});

module.exports = router;
