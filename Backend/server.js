require("dotenv").config();
const  app =require('./src/app.js')
const  connectDB=require('./src/Db/db.js');


connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("server is running at " + PORT));

app.listen(3000,()=>{
    console.log("server is running at 3000");
})