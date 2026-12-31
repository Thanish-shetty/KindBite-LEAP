const express=require('express');
const authRoutes=require('./routes/auth.routes.js');
const cookieParser=require('cookie-parser')
const donationRoutes=require('./routes/donation.routes.js')
const cors=require('cors')



const app=express();

app.use(cors({
    origin:["https://kindbite-frontend.vercel.app/api","http://localhost:5173"],
    credentials:true
}))

app.use(express.json())
app.use(cookieParser());

app.use("/api/auth",authRoutes);

app.use("/api/donation",donationRoutes);







module.exports=app;