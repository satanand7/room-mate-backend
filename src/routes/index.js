import express from 'express';
import apiRoutes from './api/index.js';
import { deviceInfoMiddleware } from '../middlewares/deviceInfo.js';


const router = express.Router();


router.use('/api', deviceInfoMiddleware, apiRoutes);

export default router;