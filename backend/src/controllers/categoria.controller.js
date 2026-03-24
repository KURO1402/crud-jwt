const { ProductoCategoria } = require('../models');

const getAll = async (req, res, next) => {
  try {
    const categorias = await ProductoCategoria.findAll();
    res.json(categorias);
  } catch (error) { next(error); }
};

const getById = async (req, res, next) => {
  try {
    const categoria = await ProductoCategoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ message: 'Categoría no encontrada.' });
    res.json(categoria);
  } catch (error) { next(error); }
};

const create = async (req, res, next) => {
  try {
    const { nombre } = req.body;
    if (!nombre) return res.status(400).json({ message: 'El nombre es requerido.' });
    const nueva = await ProductoCategoria.create({ nombre });
    res.status(201).json(nueva);
  } catch (error) { next(error); }
};

const update = async (req, res, next) => {
  try {
    const categoria = await ProductoCategoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ message: 'Categoría no encontrada.' });
    const { nombre } = req.body;
    await categoria.update({ nombre });
    res.json(categoria);
  } catch (error) { next(error); }
};

const remove = async (req, res, next) => {
  try {
    const categoria = await ProductoCategoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ message: 'Categoría no encontrada.' });
    await categoria.destroy();
    res.json({ message: 'Categoría eliminada correctamente.' });
  } catch (error) { next(error); }
};

module.exports = { getAll, getById, create, update, remove };
