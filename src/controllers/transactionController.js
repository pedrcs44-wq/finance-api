const Transaction = require('../models/Transaction');

const getAll = async (req, res) => {
  const { type, category, startDate, endDate, page = 1, limit = 20 } = req.query;
  const filter = { user: req.user._id };

  if (type) filter.type = type;
  if (category) filter.category = category;
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  try {
    const total = await Transaction.countDocuments(filter);
    const transactions = await Transaction.find(filter)
      .populate('category', 'name color icon')
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    return res.json({
      transactions,
      pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / limit) },
    });
  } catch {
    return res.status(500).json({ error: 'Erro ao buscar transações.' });
  }
};

const getById = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user._id })
      .populate('category', 'name color icon');
    if (!transaction) return res.status(404).json({ error: 'Transação não encontrada.' });
    return res.json(transaction);
  } catch {
    return res.status(500).json({ error: 'Erro ao buscar transação.' });
  }
};

const create = async (req, res) => {
  const { description, amount, type, category, date, notes } = req.body;
  if (!description || !amount || !type)
    return res.status(400).json({ error: 'Descrição, valor e tipo são obrigatórios.' });

  try {
    const transaction = await Transaction.create({
      description, amount, type, category: category || null, date, notes,
      user: req.user._id,
    });
    await transaction.populate('category', 'name color icon');
    return res.status(201).json(transaction);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao criar transação.' });
  }
};

const update = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    ).populate('category', 'name color icon');

    if (!transaction) return res.status(404).json({ error: 'Transação não encontrada.' });
    return res.json(transaction);
  } catch {
    return res.status(500).json({ error: 'Erro ao atualizar transação.' });
  }
};

const remove = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!transaction) return res.status(404).json({ error: 'Transação não encontrada.' });
    return res.json({ message: 'Transação deletada com sucesso.' });
  } catch {
    return res.status(500).json({ error: 'Erro ao deletar transação.' });
  }
};

const getSummary = async (req, res) => {
  const { month, year } = req.query;
  const now = new Date();
  const targetMonth = month ? Number(month) - 1 : now.getMonth();
  const targetYear = year ? Number(year) : now.getFullYear();

  const startDate = new Date(targetYear, targetMonth, 1);
  const endDate = new Date(targetYear, targetMonth + 1, 0, 23, 59, 59);

  try {
    const result = await Transaction.aggregate([
      { $match: { user: req.user._id, date: { $gte: startDate, $lte: endDate } } },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
    ]);

    const income = result.find((r) => r._id === 'income') || { total: 0, count: 0 };
    const expense = result.find((r) => r._id === 'expense') || { total: 0, count: 0 };

    const byCategory = await Transaction.aggregate([
      { $match: { user: req.user._id, date: { $gte: startDate, $lte: endDate } } },
      { $group: { _id: { type: '$type', category: '$category' }, total: { $sum: '$amount' } } },
      { $lookup: { from: 'categories', localField: '_id.category', foreignField: '_id', as: 'category' } },
      { $unwind: { path: '$category', preserveNullAndEmpty: true } },
      { $sort: { total: -1 } },
    ]);

    return res.json({
      period: { month: targetMonth + 1, year: targetYear },
      income: { total: income.total, count: income.count },
      expense: { total: expense.total, count: expense.count },
      balance: income.total - expense.total,
      byCategory,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao calcular resumo.' });
  }
};

module.exports = { getAll, getById, create, update, remove, getSummary };
