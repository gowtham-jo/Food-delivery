const Firm=require('../models/Firm')
const Vendor=require('../models/vendor')
const multer=require('multer')

const addFirm=async(req,res)=>{
    const{firmName,area,category,region,offer}=req.body
    const image=req.file?req.file.filename:undefined;
    const storage=multer.diskStorage({
        destination:function(req,file,cb){
            cb(null,'uploads/');
        },
        filename:function(req,file,cb){
            cb(null,Date.now()+'-'+file.originalname);
        }
    });
    const upload=multer({storage:storage})
    const vendor=await vendor.findById(req.vendorId)
}