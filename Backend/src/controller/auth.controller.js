const userModel=require('../models/user.model');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');


async function registerUser(req,res){

    const{username,email,password,role}=req.body;

    const IsalreadyExist=await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(IsalreadyExist){
        return res.status(409).json({
            message:"user already exists"
        });
    }

    const hash=await bcrypt.hash(password,10);


    const user=await userModel.create({
        username,
        email,
        password:hash,
        role
    });

     const token=jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET,{expiresIn: '15m'});

     //console.log(token);
     res.cookie("token",token,{
        httpOnly:true,
        secure:true,
        sameSite:"none",
        maxAge:7*24*60*60*1000
     });

     res.status(201).json({
        msg:"user created successfully..!",
        user
    })

}

async function loginUser(req,res){

    const {username,email,password}=req.body;

    const user=await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    });

    if(!user){
        return res.status(404).json({ msg:"Invaild credentials ...['-']"})
    }

    const isPassword=await bcrypt.compare(password,user.password);

    if(!isPassword){
        return res.status(404).json({ msg:"Invaild credentials['-']"})
    }


    //token creation
    const token=jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET);

    //console.log(token);
    res.cookie("token",token,{
        httpOnly:true,
        secure:true,
        sameSite:"none",
        maxAge:7*24*60*60*1000
     });
     
    res.status(200).json({
        msg:"login successfull",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role
        }
    })

    

}

async function logout(req,res) {
    res.clearCookie("token");
    res.status(200).json({message:"Logout successfull"})
}


module.exports={registerUser,loginUser,logout};