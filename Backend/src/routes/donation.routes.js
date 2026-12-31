const express=require('express');
const authMiddleware=require('../middleware/auth.middleware')
const donationController=require('../controller/donation.controller')
const multer=require('multer');
const upload=multer({storage:multer.memoryStorage()});

const router= express.Router();


router.post("/donate",authMiddleware.authDonor,upload.single("img"),donationController.createDonation);

router.post("/:id/claim",authMiddleware.authVolunteer,donationController.ClaimDonation);

router.post("/:id/collect",authMiddleware.authVolunteer,donationController.CollectDonation);

router.post("/:id/delivered",authMiddleware.authVolunteer,donationController.DeliveredDonation);

router.get("/available",authMiddleware.authVolunteer,donationController.getAllDonationsAvail);

router.get("/myDonations",authMiddleware.authDonor,donationController.AllMyDonations);

router.get("/:id",authMiddleware.authDonor,donationController.getInfoById);

router.patch("/:id",authMiddleware.authDonor,donationController.UpdateDonationInfo);

router.patch("/:id/cancel",authMiddleware.authDonor,donationController.CancelDonation);

router.post("/donorDashboard",authMiddleware.authDonor,donationController.getDonorDashboard);

router.post("/volunteerDashboard",authMiddleware.authVolunteer,donationController.getVolunteerDashboard);


module.exports=router;