const Category = require('../models/Category');

const getAll = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = { user: req.user._id };
    if (type) filter.type = type;
    const categories = await Category.find(filter).sort({ name: 1 });
    return res.json(categories);
  } catch {
    return res.status(500).json({ error: 'Erro ao buscar categorias.' });
  }
};

const create = async (req, res) => {
  const { name, type, color, icon } = req.body;
  if (!name || !type)
    return res.status(400).json({ error: 'Nome e tipo são obrigatórios.' });

  try {
    const category = await Category.create({ name, type, color, icon, user: req.user._id });
    return res.status(201).json(category);
  } catch {
    return res.status(500).json({ error: 'Erro ao criar categoria.' });
  }
};

const update = async (req, res) => {
  try {
    const category = await Category.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!category) return res.status(404).json({ error: 'Categoria não encontrada.' });
    return res.json(category);
  } catch {
    return res.status(500).json({ error: 'Erro ao atualizar categoria.' });
  }
};

const remove = async (req, res) => {
  try {
    const category = await Category.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!category) return res.status(404).json({ error: 'Categoria não encontrada.' });
    return res.json({ message: 'Categoria deletada com sucesso.' });
  } catch {
    return res.status(500).json({ error: 'Erro ao deletar categoria.' });
  }
};

module.exports = { getAll, create, update, remove };
