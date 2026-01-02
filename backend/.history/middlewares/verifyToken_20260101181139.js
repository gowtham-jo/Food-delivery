const Vendor=require('../models/vendor')
const jwt=require('jsonwebtoken')
const dotEnv=require('dotenv')
dotEnv.config()
const secretKey=process.env.WhatisYourName
const verifyToken=async(req,res,next)=>{
        const token=req.headers.token;
        if(!token){
            res.status(401).json({error:"token is required"})
        }
        try {
            const decoded=jwt.verify(token,secretkey)
            const vendor=await Vendor.findById(decoded.vendorId)
            if(!vendor){
                res.status(404).json({error:"vendor not found"})
            }
            req.vendorId=vendor._id
            next()
            
        } catch (error) {
            console.error(error)
            return res.status(500).json({error:"Invalid token"})
        }
}
module.exports=verifyToken