import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import connectDB from './config/db.js';
import { userRouter } from './routes/authRoutes.js';
import orderRouter from './routes/orderRoutes.js';
import productRouter from './routes/productRoutes.js';
import paymentRouter from './routes/paymentRoutes.js';
import analyticsRouter from './routes/analyticsRoutes.js';


connectDB();


const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth',userRouter);
app.use('/api/products', productRouter);
app.use('/api/orders', orderRouter);
app.use('/api/payment', paymentRouter);
app.use('/api/analytics', analyticsRouter);




app.get('/',(req,res)=>{
    res.json("APP IS RUNNING");
})

const PORT = process.env.PORT;
app.listen(PORT,()=>{
    console.log(`Server is running at port ${PORT}`);
})