// console.log("this is the first line in express js ")
import express from "express" 
import mongoose from "mongoose";
import Category from "./model/Category.js"; // extension pani rakhne blog ko 
import dotenv from "dotenv"
const app = express()

app.use(express.json())   // fecth in json format
dotenv.config()
const dburl = process.env.DB_URL

// 1. connect the database with  backend with the help of mongoose
const connectDB = async() =>{
    try{
        
        const res = await mongoose.connect(dburl)
        console.log(res)
        console.log("database connected successfully")
    }
    catch(err){
        console.log("database connection failed",err)
    }
}
connectDB()
// 3. post to the post man  and console the data 
app.post("/category/create",async(req,res)=>{
    const cat = await Category.create(req.body)
    console.log(cat)
    res.json({
        message : "Category created successfully",
        data : cat
    })
})
// get the category
app.get("/Category/getAll",async(req,res)=>{
    const categories = await Category.find()
    res.json({
        message : "Category retrive  successfully",
        data : categories

    })
})


// update the database
app.put("/Category/update/:id",async(req,res)=>{
    const updatedCategory = await Category.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.json({
        message: "Category updated successfully",
        data : updatedCategory
    })
})

// delete the database 
app.delete("/Category/delete/:id",async(req,res)=>{
    const deletedCategory = await Category.findByIdAndDelete(req.params.id,req.body)
     res.json({
        message: "Category  deleted successfully"
    })
})

//middleware it is automatically run before get 
app.use((req,res,next)=>{  // next is use to change the middleware route 
    console.log(req)  // req to server , sabai thok hunxw user ko data who is requesting 
    console.log(res)  // response from server , server bata aako code  ko details 
    next();
    console.log("middle ware working")
})
app.listen(5000)