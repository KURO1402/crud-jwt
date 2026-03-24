const { Router } = require('express');
const { login } = require('../controllers/auth.controller');

const router = Router();

// POST /auth/login  → público, genera el token
router.post('/login', login);

module.exports = router;
