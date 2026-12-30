const donorModel =require('../models/donor.model');
const {uploadFile}=require('../services/StoreDonations.service')


async function createDonation(req,res){

    const{title,description,category,quantity,pickupAddress,pickupDate,expiryDate}=req.body;

    const img=req.file;
    if(!img){
        res.status(400).json({msg:"image required"});
    }
    //console.log("uploaded img",img);
    
    

    const result= await uploadFile(img.buffer.toString("base64"));

    try{
        const donation= await donorModel.create({
        title,
        description,
        image:result.url,
        category,quantity,
        pickupAddress,
        pickupDate,
        expiryDate,
        donor:req.donor.id,
        status:"available"
    });

    res.status(201).json({
        msg:"donation created."
    });
    }
    catch(err){
        res.status(500).json({msg:err.message});
    }

    //console.log("Donor data:", req.donor);

}










module.exports={createDonation};