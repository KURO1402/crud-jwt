const { ErrorLog } = require('../models');

// Fuerza un error para probar el ErrorMiddleware
const forceError = (req, res, next) => {
  next(new Error('Error forzado desde el endpoint /errors/force'));
};

// Retorna todos los errores registrados
const getErrors = async (req, res, next) => {
  try {
    const errors = await ErrorLog.findAll({ order: [['fecha', 'DESC']] });
    res.json(errors);
  } catch (error) { next(error); }
};

module.exports = { forceError, getErrors };
