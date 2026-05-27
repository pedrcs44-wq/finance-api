const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getAll, getById, create, update, remove, getSummary } = require('../controllers/transactionController');

router.use(auth);

/**
 * @swagger
 * tags:
 *   name: Transactions
 *   description: Gerenciamento de transações financeiras
 */

/**
 * @swagger
 * /transactions/summary:
 *   get:
 *     summary: Resumo financeiro do mês
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *         description: Mês (1-12). Padrão é o mês atual.
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *         description: Ano. Padrão é o ano atual.
 *     responses:
 *       200:
 *         description: Resumo com receitas, despesas, saldo e por categoria
 */
router.get('/summary', getSummary);

/**
 * @swagger
 * /transactions:
 *   get:
 *     summary: Listar todas as transações
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [income, expense]
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: Lista paginada de transações
 */
router.get('/', getAll);

/**
 * @swagger
 * /transactions/{id}:
 *   get:
 *     summary: Buscar transação por ID
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Dados da transação
 *       404:
 *         description: Não encontrada
 */
router.get('/:id', getById);

/**
 * @swagger
 * /transactions:
 *   post:
 *     summary: Criar nova transação
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [description, amount, type]
 *             properties:
 *               description:
 *                 type: string
 *                 example: Salário
 *               amount:
 *                 type: number
 *                 example: 3500.00
 *               type:
 *                 type: string
 *                 enum: [income, expense]
 *                 example: income
 *               category:
 *                 type: string
 *                 example: 64f1a2b3c4d5e6f7a8b9c0d1
 *               date:
 *                 type: string
 *                 format: date
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Transação criada com sucesso
 */
router.post('/', create);

/**
 * @swagger
 * /transactions/{id}:
 *   put:
 *     summary: Atualizar transação
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Transação atualizada
 *       404:
 *         description: Não encontrada
 */
router.put('/:id', update);

/**
 * @swagger
 * /transactions/{id}:
 *   delete:
 *     summary: Deletar transação
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deletada com sucesso
 *       404:
 *         description: Não encontrada
 */
router.delete('/:id', remove);

module.exports = router;
