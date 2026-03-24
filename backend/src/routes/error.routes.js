const { Router } = require('express');
const verifyToken = require('../middlewares/auth.middleware');
const { forceError, getErrors } = require('../controllers/error.controller');

const router = Router();

router.use(verifyToken); // Requiere token

router.get('/force', forceError);   // Fuerza un error
router.get('/',      getErrors);    // Lista errores registrados

module.exports = router;
