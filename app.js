import express from 'express';
import dotenv from 'dotenv';
import productRoutes from './Routes/route_products.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';

app.use('/products', productRoutes);


export default app;
export { PORT, HOST };