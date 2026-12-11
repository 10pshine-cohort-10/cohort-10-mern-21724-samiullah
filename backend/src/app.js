import dotenv from "dotenv";
dotenv.config();
import express from 'express';
import customError from './utils/customError.js';
import globalErrorHandler from './middleware/globalErrorHandler.js'
import {testDbConnection} from './config/db.js'
import logger from './config/logger.js';

const app = express();

try {
    await testDbConnection();
    logger.info("MySQL connected successfully");
} catch (error) {
    logger.error(`${ error.message},Database connection failed`);
    process.exit(1);
}

app.use(express.json());

app.get('/', (req, res)=>
{
    return res.send("API running fine");
});

app.get('/notes', (req, res)=>{
return res.send('YAY! we got the notes');
});

app.use((req, res, next)=>{
const err = new customError(`Can't find ${req.originalUrl} on the server!`, 404);
next(err);
});

app.use(globalErrorHandler);

export default app;