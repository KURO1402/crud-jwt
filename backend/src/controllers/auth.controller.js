const jwt = require('jsonwebtoken');
require('dotenv').config();

const ADMIN_USER = 'admin';
const ADMIN_PASS = '123456';

const login = (req, res, next) => {
  try {
    const { usuario, clave } = req.body;

    if (!usuario || !clave) {
      return res.status(400).json({ message: 'Usuario y clave son requeridos.' });
    }

    if (usuario !== ADMIN_USER || clave !== ADMIN_PASS) {
      return res.status(401).json({ message: 'Credenciales incorrectas.' });
    }

    const token = jwt.sign(
      { usuario },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return res.status(200).json({ token });
  } catch (error) {
    next(error);
  }
};

module.exports = { login };
