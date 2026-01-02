const mongoose=require('mongoose')
const vendorSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
})
const firmSchema=new mongoose.Schema({
    
})
const Vendor=mongoose.model('vendor',vendorSchema);
module.exports=Vendor;