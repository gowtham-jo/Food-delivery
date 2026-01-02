const Firm=require('../models/Firm')
const Vendor=require('../models/vendor')
const multer=require('multer')
const storage=multer.diskStorage({
        destination:function(req,file,cb){
            cb(null,'uploads/');
        },
        filename:function(req,file,cb){
            cb(null,Date.now()+'-'+file.originalname);
        }
    });
    const upload=multer({storage:storage})
const addFirm=async(req,res)=>{
  try {
      const{firmName,area,category,region,offer}=req.body
    const image=req.file?req.file.filename:undefined;
    
    const vendor=await vendor.findById(req.vendorId)
    if(!vendor){
        res.status(404).json({message:"vendor not found"})
        console.error(error)
    }
    const firm=new Firm({
        firmName,area,category,region,offer,image,vendor:Vendor._id
    })
    await firm.save()
    return res.status(200).json({message:"firm added succesfully"})
  } catch (error) {
    console.error(error)
    res.status(500).json({message:"internal server error"})
  }
}
module.exports={addFirm:[upload.single('image'),addFirm]}