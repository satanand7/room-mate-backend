import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';


import connectToDatabase from './db.js';
import routes from './src/routes/index.js';
import { globalErrorHandler, jsonErrorHandler } from './src/middlewares/handleErrors.js';
import logger from './src/utils/logger.js';
import { customResponse } from './src/middlewares/customResponse.js';

const PORT = process.env.PORT || 3000;

dotenv.config();

const app = express();

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl)
        if (!origin) return callback(null, true); // Allow requests with no origin (like mobile apps or curl)

        // You can put a whitelist here if needed
        const allowedOrigins = ['http://localhost:5173']
        // return callback(null, origin);
        return allowedOrigins.indexOf(origin) !== -1 ? callback(null, true) : callback(new Error('Not allowed by CORS'));
    },

    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type,Authorization',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser()); // Middleware to parse cookies
app.use(customResponse); // Custom response middleware
app.use(jsonErrorHandler); // Middleware for handling JSON errors

connectToDatabase();

app.use(routes);

app.use(globalErrorHandler); // Global error handler for unhandled errors



app.listen(PORT, () => {

    console.log(`Server is running on port ${PORT}`);
    logger.info('App started');

});