import express from 'express';

import authRoute from './authRoute.js';
import transactionRoute from './transactionRoute.js';

const router = express.Router();

router.use('/auth', authRoute);
router.use('/transactions', transactionRoute);

export default router;
    