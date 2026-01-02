const express=require('express')
const app=express()
const PORT=4000
const dotenv=require('dotenv')
const bodyParser=require('body-parser')
const mongoose=require('mongoose')
const vendorRouter=require('./routes/vendorRoutes')
const firmRoutes=require('./routes/firmRoutes')
dotenv.config()
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB connected Sucessfully!"))
.catch((error)=>console.log(error))
app.use(bodyParser.json())
app.use('/vendor',vendorRouter)
app.use
app.listen(PORT,()=>{
    console.log(`server started and running at ${PORT}`)
})
app.use('/home',(req,res)=>{
    res.send("<h1>welcome to SUBY")
})