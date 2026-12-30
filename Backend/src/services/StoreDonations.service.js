const {ImageKit}=require("@imagekit/nodejs");

const ImagekitClient=new ImageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY

})

async function uploadFile(file){
    const result=await ImagekitClient.files.upload({
        file,
        fileName:"donation_" + Date.now(),
        folder:"Donation/donor/"
    })
    return result;
}


module.exports={uploadFile};