import express from 'express';
import index from './routes/index.js';

const app = express();

app.use(express.json());
app.use('api/', index);

export default app;