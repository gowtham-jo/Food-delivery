const vendor=require('../models/vendor')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcryptjs')
const vendorRegister=async(req,res)=>{
    const {username,email,password}=req.body
    try{
        const vendorEmail=await vendor.findOne({email})
        if(vendorEmail){
            retu
            rn res.status(400).json("Email already token")
        }
    }
}