import express from 'express';
import customError from './utils/customError.js';
import globalErrorHandler from './middleware/globalErrorHandler.js'

const app = express();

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