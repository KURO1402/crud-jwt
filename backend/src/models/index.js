const sequelize = require('../config/database');
const ProductoCategoria = require('./productoCategoria');
const Producto = require('./producto');
const ErrorLog = require('./errorLog');

module.exports = { sequelize, ProductoCategoria, Producto, ErrorLog };
