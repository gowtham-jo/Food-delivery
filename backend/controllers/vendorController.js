const vendor=require('../models/vendor')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcryptjs')
const dotEnv=require('dotenv')
dotEnv.config()
const secretKey=process.env.WhatIsYourName
const vendorRegister=async(req,res)=>{
    const {username,email,password}=req.body
    try{
        const vendorEmail=await vendor.findOne({email})
        if(vendorEmail){
            return res.status(400).json("Email already token")
        }
        const hashedPassword=await bcrypt.hash(password,10)
        const newVendor=new vendor({
            username,
            email,
            password:hashedPassword,
        });
        await newVendor.save();
        res.status(201).json({message:'vendor registered succesfully'})
        console.log('registered')
    }catch(error){
        console.error(error)
        res.status(500).json({error:"internal server error"})
    }
}
const vendorLogin=async(req,res)=>{
    const {email,password}=req.body;
try{
    const Vendor=await vendor.findOne({email})
    if(!Vendor || !(await bcrypt.compare(password,Vendor.password))){
        return res.status(401).json({error:"Invalid username or Password"})
    }
    const token=jwt.sign({vendorId:Vendor._id},secretKey,{expiresIn:'2h'})
    res.status(200).json({success:"Login sucessful",token})
    console.log(email,"this is token",token)
}
catch(error){
    res.status(500).json({error:"Internal server error"})
    console.error(error)
}
}
module.exports={vendorRegister,vendorLogin}

