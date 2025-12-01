const express = require('express');
const router = express.Router();
router.use('/auth', require('./auth'));
router.use('/leaves', require('./leaves'));
module.exports = router;
