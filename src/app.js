import express from 'express';
import authRoutes from './Routes/authRoutes.js'
import cookieParser from 'cookie-parser';

const app = express();
app.use(express.json());
app.use('/api/auth',routes);
app.use(cookieParser());
res.cookie('token',token);


export default app;
