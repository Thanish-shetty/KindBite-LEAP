const jwt=require('jsonwebtoken');

async function authDonor(req,res,next) {

    const token=req.cookies.token;

    if(!token){
        return res.status(401).json({msg:'Unauthorised access!!!'});
    }

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);

        //console.log(decoded);

        if(decoded.role!=='donor'){
            return res.status(403).json({
                msg:"No access"
            });
        }

        req.donor=decoded;
        
         return res.status(401).json({ msg: "Invalid or expired token" });

        next();
    }
    catch(error){
        console.log("auth error:",error);
    }
    
}


async function authVolunteer(req,res,next) {

    const token=req.cookies.token;

    if(!token){
        return res.status(401).json({msg:'Unauthorised access!!!'});
    }

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);

       // console.log(decoded);

        if(decoded.role!=='volunteer'){
            return res.status(403).json({
                msg:"No access"
            });
        }

        req.volunteer=decoded;
        
        return res.status(401).json({ msg: "Invalid or expired token" });
        next();
    }
    catch(error){
        console.log("auth error:",error);
    }

   
}

module.exports={authDonor,authVolunteer};