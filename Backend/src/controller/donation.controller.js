const { Types } = require('mongoose');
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

};

async function getAllDonationsAvail(req,res){

    const Alldonations= await donorModel.find({status:"available"}).limit(10);

    res.status(200).json({
        msg:"Available donations",
        Alldonations:Alldonations
    });

} ;

async function AllMyDonations(req,res) {

    try{
        const donorId=req.donor.id;
        //console.log(donorId);
        
        const Alldonations= await donorModel.find({donor:donorId}).sort();

        res.status(200).json({
            msg:"My donations",
            data:Alldonations
        })
    }
    catch(err){
        res.status(500).json({
            sucess:false,
            message:failed,
            error:err.message
        })
    }

};

async function getInfoById(req,res){

    const info = await donorModel.findById(req.params.id);

    res.status(200).json({
        msg:"All info by id",
        info:info
    })
};

async function UpdateDonationInfo(req,res) {
    try {
        const id  = req.params.id;

        // 1. Find donation by ID
        const donation = await donorModel.findById(id);

        if (!donation) {
        return res.status(404).json({
            success: false,
            message: "Donation not found",
        });
        }


        // 3. Check donation status
        if (donation.status !== "available") {
        return res.status(400).json({
            success: false,
            message: "Only available donations can be updated",
        });
        }

        // 4. Allowed fields
        const allowedFields = [
        "title",
        "quantity",
        "description",
        "category",
        "pickupAddress",
        "pickupDate",
        "expiryDate",
        ];

        // 5. Update only allowed fields
        allowedFields.forEach((field) => {
        if (req.body[field] !== undefined) {
            donation[field] = req.body[field];
        }
        });

        // 6. Save updated donation
        await donation.save();

        return res.status(200).json({
        success: true,
        message: "Donation updated successfully",
        donation,
        });

    } catch (error) {
        return res.status(500).json({
        success: false,
        message: error.message,
        });
        console.log(error);
    }
};

async function CancelDonation(req,res){
    try{

        const id=req.params.id;

         const cancelDonation = await donorModel.findByIdAndUpdate(id,
            {status:"cancelled"},
            {new:true}
        );
        res.status(200).json({
            msg:"status = CANCELLED",
            DATA:cancelDonation
        });


    }catch(error){
        res.status(500).json({
            msg:error,
            error:error.message
        });
    }
};

async function ClaimDonation(req,res){
    
    try {
        // 1. Get donation ID from URL
        const id = req.params.id;

        // 2. Get volunteer ID from JWT
        const volunteerId = req.volunteer.id;

        // 3. Find and claim an available donation atomically
    const donation = await donorModel.findOneAndUpdate(
        {
            _id: id,
            status: "available",
        },
        {
            $set: {
            volunteer: volunteerId,
            status: "assigned",
            },
        },
        {
            returnDocument:"after",
            runValidators: true,
        }
    );

        // 4. Check whether donation was found and claimed
        if (!donation) {
        const existingDonation = await donorModel.findById(id);

        if (!existingDonation) {
            return res.status(404).json({
            success: false,
            message: "Donation not found",
            });
        }

        return res.status(400).json({
            success: false,
            message: "Donation is no longer available for claiming",
        });
        }

       // 5. Send response
    return res.status(200).json({
        success: true,
        message: "Donation claimed successfully",
        donation,
    }); 

} catch (error) {
        return res.status(500).json({
        success: false,
        message: error.message,
        });

        console.log(error);
        
    }
        
};

async function CollectDonation(req,res){
    
    try {
        // 1. Get donation ID from URL
        const id = req.params.id;

        // 3. Find and collect an assigned donation atomically
    const donation = await donorModel.findOneAndUpdate(
        {
            _id: id,
            status: "assigned",
        },
        {
            $set: {
            status: "collected",
            },
        },
        {
            returnDocument:"after",
            runValidators: true,
        }
    );

        // 4. Check whether donation was found and claimed
    if (!donation) {
        const existingDonation = await donorModel.findById(id);

            if (!existingDonation) {

            return res.status(404).json({
            success: false,
            message: "Donation not found",
            });
            }
            

        }

       // 5. Send response
    return res.status(200).json({
        success: true,
        message: "Donation collected successfully",
        donation,
    }); 

} catch (error) {
        return res.status(500).json({
        success: false,
        message: error.message,
        });

        console.log(error);
        
    }
        
};

async function DeliveredDonation(req,res){
    
    try {
        // 1. Get donation ID from URL
        const id = req.params.id;

        // 3. Find and collect an assigned donation atomically
    const donation = await donorModel.findOneAndUpdate(
        {
            _id: id,
            status: "collected",
        },
        {
            $set: {
            status: "delivered",
            },
        },
        {
            returnDocument:"after",
            runValidators: true,
        }
    );

        // 4. Check whether donation was found and claimed
    if (!donation) {
        const existingDonation = await donorModel.findById(id);

            if (!existingDonation) {

            return res.status(404).json({
            success: false,
            message: "Donation not found",
            });
            }
            

        }

       // 5. Send response
    return res.status(200).json({
        success: true,
        message: "Donation delivered successfully",
        donation,
    }); 

} catch (error) {
        return res.status(500).json({
        success: false,
        message: error.message,
        });

        console.log(error);
        
    }
        
};



module.exports={createDonation,getAllDonationsAvail,AllMyDonations,getInfoById,
                UpdateDonationInfo,CancelDonation,ClaimDonation,CollectDonation,DeliveredDonation};