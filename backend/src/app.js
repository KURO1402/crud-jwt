require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const authRoutes = require('./routes/auth.routes');
const categoriaRoutes = require('./routes/categoria.routes');
const productoRoutes = require('./routes/producto.routes');
const errorRoutes = require('./routes/error.routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares globales ─────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Rutas ────────────────────────────────────────────────────
app.use('/auth', authRoutes);       // público
app.use('/categorias', categoriaRoutes);  // protegido
app.use('/productos', productoRoutes);   // protegido
app.use('/errors', errorRoutes);      // protegido

// ── Ruta no encontrada ───────────────────────────────────────
app.use((req, res, next) => {
  const error = new Error('Ruta no encontrada');
  error.status = 404;
  next(error);
});

// ── Error Middleware (debe ir al final) ──────────────────────
app.use(errorMiddleware);

// ── Conexión a BD e inicio del servidor ─────────────────────
sequelize.authenticate()
  .then(() => {
    console.log('Conexión a MySQL establecida.');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error al conectar a MySQL:', err.message);
    process.exit(1);
  });
