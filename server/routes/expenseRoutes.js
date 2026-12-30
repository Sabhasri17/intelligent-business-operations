
import express from 'express';

import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense
} from '../controllers/expenseController.js';

import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, adminOnly, getExpenses);
router.post('/', protect, adminOnly, addExpense);
router.put('/:id', protect, adminOnly, updateExpense);
router.delete('/:id', protect, adminOnly, deleteExpense);

export default router;
