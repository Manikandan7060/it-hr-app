require('dotenv').config();
const { sequelize, User } = require('../models');
const bcrypt = require('bcrypt');

async function seed(){
  await sequelize.sync();
  const exists = await User.findOne({ where: { email: 'admin@example.com' } });
  if(!exists){
    await User.create({ name: 'Admin', email: 'admin@example.com', passwordHash: await bcrypt.hash('admin123',10), role: 'superadmin' });
    console.log('Seeded admin@example.com / admin123');
  } else console.log('Admin exists');
  process.exit(0);
}
seed();
