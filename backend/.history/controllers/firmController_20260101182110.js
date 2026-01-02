const Firm=require('../models/Firm')
const Vendor=require('../models/vendor')
const multer=require('multer')

const addFirm=async(req,res)=>{
    const{firmName,area,category,region,offer}=req.body
    const image=req.file?req.file.filename:undefined;
    
    const vendor=await vendor.findById(req.vendorId)
}