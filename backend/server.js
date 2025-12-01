require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { sequelize } = require('./src/models');
const routes = require('./src/routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api', routes);

const PORT = process.env.PORT || 4000;

async function start(){
  await sequelize.sync();
  app.listen(PORT, ()=> console.log(`Server listening on ${PORT}`));
}
start();
