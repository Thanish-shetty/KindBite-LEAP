const { Types } = require('mongoose');
const donorModel =require('../models/donor.model');
const {uploadFile}=require('../services/StoreDonations.service')
const mongoose=require("mongoose")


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


async function getDonorDashboard(req, res) {
    try {
        const donorId = req.donor.id;

        // Total donations created by donor
        const totalDonations = await donorModel.countDocuments({
            donor: donorId
        });

        // Available donations
        const availableDonations = await donorModel.countDocuments({
            donor: donorId,
            status: "available"
        });

        // Assigned donations
        const assignedDonations = await donorModel.countDocuments({
            donor: donorId,
            status: "assigned"
        });

        // Collected donations
        const collectedDonations = await donorModel.countDocuments({
            donor: donorId,
            status: "collected"
        });

        // Delivered donations
        const deliveredDonations = await donorModel.countDocuments({
            donor: donorId,
            status: "delivered"
        });

        // Cancelled donations
        const cancelledDonations = await donorModel.countDocuments({
            donor: donorId,
            status: "cancelled"
        });

        // Expired donations
        const expiredDonations = await donorModel.countDocuments({
            donor: donorId,
            status: "expired"
        });

        // Total quantity donated
        const quantityResult = await donorModel.aggregate([
            {
                $match: {   //before it was donorId(it give 0 as quntity,it can't read string it is from req.donor.id,soo)
                            //rewrited to objectId
                    donor: new mongoose.Types.ObjectId(donorId),
                    status:{
                        $ne:"cancelled"
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    totalQuantity: { $sum: "$quantity" }
                }
            }
        ]);

        //console.log(quantityResult);
        

        res.status(200).json({
            message: "Donor dashboard statistics fetched successfully",

            statistics: {
                totalDonations,
                availableDonations,
                assignedDonations,
                collectedDonations,
                deliveredDonations,
                cancelledDonations,
                expiredDonations,
                totalQuantity: quantityResult[0]?.totalQuantity || 0
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch donor dashboard statistics",
            error: error.message
        });
    }
}


async function getVolunteerDashboard(req, res) {
    try {
        const volunteerId = req.volunteer.id;

        // Total donations claimed by volunteer
        const totalClaimed = await donorModel.countDocuments({
            volunteer: volunteerId,
            status: {
                $ne: "available"
            }
        });

        // Donations waiting for pickup
        const pendingPickups = await donorModel.countDocuments({
            volunteer: volunteerId,
            status: "assigned"
        });

        // Donations collected but not yet delivered
        const pendingDeliveries = await donorModel.countDocuments({
            volunteer: volunteerId,
            status: "collected"
        });

        // Successfully delivered donations
        const deliveredDonations = await donorModel.countDocuments({
            volunteer: volunteerId,
            status: "delivered"
        });

        // Cancelled donations
        const cancelledDonations = await donorModel.countDocuments({
            volunteer: volunteerId,
            status: "cancelled"
        });

        // Total quantity successfully delivered
        const quantityResult = await donorModel.aggregate([
            {
                $match: {
                    volunteer: new mongoose.Types.ObjectId(volunteerId),
                    status: "delivered"
                }
            },
            {
                $group: {
                    _id: null,
                    totalQuantity: {
                        $sum: "$quantity"
                    }
                }
            }
        ]);

        const totalQuantity =
            quantityResult[0]?.totalQuantity || 0;

        res.status(200).json({
            message: "Volunteer dashboard fetched successfully",

            statistics: {
                totalClaimed,
                pendingPickups,
                pendingDeliveries,
                deliveredDonations,
                cancelledDonations,
                totalQuantity
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch volunteer dashboard",
            error: error.message
        });
    }
}




module.exports={createDonation,getAllDonationsAvail,AllMyDonations,getInfoById,
                UpdateDonationInfo,CancelDonation,ClaimDonation,CollectDonation,DeliveredDonation,
                getDonorDashboard,getVolunteerDashboard};