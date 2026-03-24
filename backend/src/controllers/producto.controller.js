const { Producto, ProductoCategoria } = require('../models');

const getAll = async (req, res, next) => {
  try {
    const productos = await Producto.findAll({
      include: [{ model: ProductoCategoria, as: 'categoria' }],
    });
    res.json(productos);
  } catch (error) { next(error); }
};

const getById = async (req, res, next) => {
  try {
    const producto = await Producto.findByPk(req.params.id, {
      include: [{ model: ProductoCategoria, as: 'categoria' }],
    });
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado.' });
    res.json(producto);
  } catch (error) { next(error); }
};

const create = async (req, res, next) => {
  try {
    const { nombre, precio, stock, id_categoria } = req.body;
    if (!nombre || precio === undefined || !id_categoria) {
      return res.status(400).json({ message: 'nombre, precio e id_categoria son requeridos.' });
    }
    const nuevo = await Producto.create({ nombre, precio, stock, id_categoria });
    res.status(201).json(nuevo);
  } catch (error) { next(error); }
};

const update = async (req, res, next) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado.' });
    const { nombre, precio, stock, id_categoria } = req.body;
    await producto.update({ nombre, precio, stock, id_categoria });
    res.json(producto);
  } catch (error) { next(error); }
};

const remove = async (req, res, next) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado.' });
    await producto.destroy();
    res.json({ message: 'Producto eliminado correctamente.' });
  } catch (error) { next(error); }
};

module.exports = { getAll, getById, create, update, remove };
