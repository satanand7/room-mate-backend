
import express  from 'express';
import {createTransaction} from '../../controllers/transaction/index.js';
import authMiddleware from '../../middlewares/authMiddleware.js';

const router = express.Router();

// POST route to create a transaction
router.post('/create', authMiddleware, createTransaction);

export default router;
