// console.log("this is the first line in express js ")
import express from "express" 
import mongoose from "mongoose";
import Blog from "./model/Blog.js"; // extension pani rakhne blog ko 
import dotenv from "dotenv"
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 75000,
    category: "Electronics",
    description: "High-performance laptop",
    image: "/images/laptop.jpg",
  },
  {
    id: 2,
    name: "Smartphone",
    price: 35000,
    category: "Electronics",
    description: "Latest Android smartphone",
    image: "/images/phone.jpg",
  },
  {
    id: 3,
    name: "Headphones",
    price: 2500,
    category: "Accessories",
    description: "Wireless headphones",
    image: "/images/headphones.jpg",
  },
];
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
app.post("/blog/create",async(req,res)=>{
    const abc = await Blog.create(req.body)
    console.log(abc)
    res.json({
        message : "Blog created successfully",
        data : abc
    })
})

// get the elements from the database
app.get("/blog/getAll",async(req,res)=>{
    const blogs = await Blog.find()
    res.json({
        message : "Blog retrive  successfully",
        data : blogs

    })
})

// update the database
app.put("/blog/update/:id",async(req,res)=>{
    const updatedBlog = await Blog.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.json({
        message: "blog updated successfully",
        data : updatedBlog
    })
})

// delete the database 
app.delete("/blog/delete/:id",async(req,res)=>{
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id,req.body)
     res.json({
        message: "blog deleted successfully"
    })
})






//middleware it is automatically run before get 
app.use((req,res,next)=>{  // next is use to change the middleware route 
    console.log(req)  // req to server , sabai thok hunxw user ko data who is requesting 
    console.log(res)  // response from server , server bata aako code  ko details 
    next();
    console.log("middle ware working")
})
app.get("/product/:id", (req,res)=>{
    console.log(req.params.id)
    const filteredProduct = products.filter((item)=>item.id===+req.params.id)  // + to change it to the number in backend node js || Number(req.params.id)
    res.json(filteredProduct)
    const response ={
        status: "ok",
        name:"manish giri"
    }
    res.send(response)
})
app.get("products",(req,res)=>{
    console.log(req.query)     // after ? lajeorjoejr in the url of the site 


})

// ? catergoty=electronics   
app.get("products",(req,res)=>{  // response and request 
    console.log(req.query)     // after ? lajeorjoejr in the url of the site 
    if(req.query.category){
        const filteredProduct = products.filter((item)=>item.category.toLowerCase()===req.query.category.toLowerCase())
        res.json(filteredProduct)  

    }

})

// ? price > 200 matra show garne   
app.get("products",(req,res)=>{  // response and request 
    console.log(req.query)     // after ? lajeorjoejr in the url of the site 
    if(req.query.price){
        const filteredProduct = products.filter((item)=>item.price>=200)
        res.json(filteredProduct)  

    }

})
app.get("/product",(req,res)=>{
    console.log("COnsoling in backend terminal")
    console.log(req.query) 
    if(req.query.price && req.query.category) {
        const filteredProduct = products.filter((item)=>((item.price >= req.query.price) &&
          (item.category.toLowerCase() === req.query.category.toLowerCase())
        ))


     return res.json(filteredProduct)
    }
    res.send()
})

// dynamic routing 
// profile/mainsh or nabin 
app.get("products/:username",(req,res)=>{
    console.log(req.query)     // after ? lajeorjoejr in the url of the site 
    console.log(`hello from ${username}`)
    res.send(`hello from ${req.params.username}`)  // to print in the site url 


})  
app.get("/",(req,res)=>{
    console.log(req.query)     // after ? lajeorjoejr in the url of the site 
    // console.log(`hello from ${username}`)
    // res.send(`hello from ${req.params.username}`)  // to print in the site url 
    res.send("hello world")


})  
app.post("/",(req,res)=>{
    // console.log(req.query)     // after ? lajeorjoejr in the url of the site 
    // console.log(`hello from ${username}`)
    // res.send(`hello from ${req.params.username}`)  // to print in the site url 
    res.send("hello world")


})  
// post data  
app.post("/create",(req,res)=>{
    console.log(req.body)
    res.json({
        message : "data created successfully"
    });

})

app.listen(5000)
