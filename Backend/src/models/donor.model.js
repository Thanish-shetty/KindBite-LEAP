const mongoose=require('mongoose');


const donorSchema = new mongoose.Schema({
        donor: {
            type:mongoose.Schema.Types.ObjectId,
            ref:'users',
            required:true
        },
        volunteer:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'users',
            default:null
        },
        image:{
            type:String,
            required:true
        },
        title:{
            type:String,
            required:true
        },
        description:{
            type:String,
            required:true
        },
        category: {
            type:String,
            enum:['food','clothes','essentials','other'],
            required:true
        },
        quantity: {
            type:Number,
            required:true,
            min:1
        },
        pickupAddress:{
            type:String,
            required:true
        },
        pickupDate:{
            type:Date,
            required:true
        },
        expiryDate:{
            type:Date,
            required:function(){
                return this.category==='food';
            }
        },
        status: {
            type: String,
            enum: [
            "available",
            "assigned",
            "collected",
            "delivered",
            "cancelled",
            "expired"
            ],
            required:true
        },
        createdAt: {
            type:Date,
            default:Date.now
        }

});


const donorModel=mongoose.model("donor",donorSchema);


module.exports=donorModel;