const Firm=require('../models/Firm')
const Vendor=require('../models/vendor')
const addFirm=async(req,res)=>{
    const{firmName,area,category,region,offer,image}=req.body
    const vendor=await vendor.findById(req.vendorId)
}