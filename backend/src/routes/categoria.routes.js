const { Router } = require('express');
const verifyToken = require('../middlewares/auth.middleware');
const {
  getAll, getById, create, update, remove,
} = require('../controllers/categoria.controller');

const router = Router();

router.use(verifyToken); // Todas las rutas requieren token

router.get('/',       getAll);
router.get('/:id',    getById);
router.post('/',      create);
router.put('/:id',    update);
router.delete('/:id', remove);

module.exports = router;
