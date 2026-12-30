const express=require('express');
const authMiddleware=require('../middleware/auth.middleware')
const donationController=require('../controller/donation.controller')
const multer=require('multer');
const upload=multer({storage:multer.memoryStorage()});

const router= express.Router();


router.post("/donate",authMiddleware.authDonor,upload.single("img"),donationController.createDonation);

router.get("/available",authMiddleware.authVolunteer,donationController.getAllDonationsAvail);


module.exports=router;