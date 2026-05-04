import app from './src/app.js';
import connectDB from './src/DB/db.js';
connectDB();

 app.listen(3000,()=>{
    console.log('the server is running on the port 3000');

 });

