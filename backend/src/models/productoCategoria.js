const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProductoCategoria = sequelize.define('ProductoCategoria', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
}, {
  tableName: 'producto_categoria',
  timestamps: false,
});

module.exports = ProductoCategoria;
