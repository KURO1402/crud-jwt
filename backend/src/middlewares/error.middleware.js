const ErrorLog = require('../models/errorLog');

const errorMiddleware = async (err, req, res, next) => {
  console.error('Error capturado:', err.message);

  try {
    await ErrorLog.create({
      mensaje: err.message || 'Error desconocido',
      stack:   err.stack   || null,
      endpoint: req.originalUrl || null,
    });
  } catch (dbError) {
    console.error('No se pudo guardar el error en la BD:', dbError.message);
  }

  res.status(err.status || 500).json({
    message: err.message || 'Error interno del servidor.',
  });
};

module.exports = errorMiddleware;
