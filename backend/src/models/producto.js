const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const ProductoCategoria = require('./productoCategoria');

const Producto = sequelize.define('Producto', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  precio: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  id_categoria: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: ProductoCategoria,
      key: 'id',
    },
  },
}, {
  tableName: 'producto',
  timestamps: false,
});

Producto.belongsTo(ProductoCategoria, { foreignKey: 'id_categoria', as: 'categoria' });
ProductoCategoria.hasMany(Producto, { foreignKey: 'id_categoria', as: 'productos' });

module.exports = Producto;
