const express = require("express")
const app = express()
const dotenv =require("dotenv")
dotenv.config();
 const mongoose =  require("mongoose")
const {PORT , DB_USERNAME , DB_PASSWORD} =process.env
const UserRouter = require('./router/UserRouter')
const ProductRouter = require("./router/ProductRouter")

const DB_URL = `mongodb+srv://${DB_USERNAME}:${DB_PASSWORD}@cluster0.mqh7sqq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
mongoose.connect(DB_URL).then(function(connection){
 }).catch(err => console.log(err))


app.use(express.json())

app.use("/api/users",UserRouter)
app.use("/api/products",ProductRouter)
app.get("/search",function(req,res){
    console.log(req.query)
    res.status(200).json({
        status : "success",
        message : req.query
    })
})

//  const putuserdetailsisEmpty = async function(req,res,next){
//     if(req.method == "PUT"){
//         const username = req.body;

//         const  isEmpty = Object.keys(username).length===0;
        
//         if(isEmpty){
//             res.status(400).json({
//                 status:"failed",
//                 message:"username should be provided"
//             })
//     }
//     else{
//         next();
//     }
// }
//     else{
//         next();

//     }
//  }

//  const updateusername = async function(id,username){
//     const user = Datastored.find(user =>{
//         return user.id == id;
//     })
//    if(user == undefined){
//     return "User not Found"
//    }
//    else{
//      user.username = username

//     return user
//    }
// }

//  const putuserdetails = async function(req,res){
//     const userId = req.params.userId;
//         const {username} = req.body;

//     const userdetails = updateusername(userId,username)

//     try{
//         if(userdetails === "User not Found"){
//            throw new Error(`user with ${userId} is not Present to update`)
//         }
//         else{
//             res.status(200).json({
//                 status : "success",
//                 message : userdetails,
//             })

//         }

//     }
//     catch(e){
//  res.status(400).json({
//     status:"failed",
//     message:e.message,
//  })
//     }
// }


// app.put("/api/users/:userId",putuserdetailsisEmpty,putuserdetails)




//*****************Products data************************ */


const finalerror = function(req,res){
    res.status(400).json({
        status : "failed",
        message : "something went wrong"
    })
}
app.use(finalerror)
app.listen(PORT,() =>{
    console.log(`server is started at port ${PORT}`)
})