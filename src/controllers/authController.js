const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });

  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: 'E-mail já cadastrado.' });

    const user = await User.create({ name, email, password });
    return res.status(201).json({ user, token: generateToken(user._id) });
  } catch (err) {
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });

  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ error: 'Credenciais inválidas.' });

    return res.json({ user, token: generateToken(user._id) });
  } catch {
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const me = async (req, res) => {
  return res.json(req.user);
};

module.exports = { register, login, me };
