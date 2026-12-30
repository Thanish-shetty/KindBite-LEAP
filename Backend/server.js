require("dotenv").config();
const  app =require('./src/app.js')
const  connectDB=require('./src/Db/db.js');


connectDB();

app.listen(3000,()=>{
    console.log("server is running at 3000");
})