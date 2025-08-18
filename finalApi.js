const express = require("express")
const app = express()
const dotenv =require("dotenv")
dotenv.config();
 const mongoose =  require("mongoose")

 

const {PORT , DB_USERNAME , DB_PASSWORD} =process.env

const DB_URL = `mongodb+srv://${DB_USERNAME}:${DB_PASSWORD}@cluster0.mqh7sqq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
mongoose.connect(DB_URL).then(function(connection){
    console.log(connection)
 }).catch(err => console.log(err))

 const UserSchemaRules = {
    name : {
        type:String,
        require :true
    },
    email : {
        type : String,
        require : true,
        unique : true
    },
    password : {
        type : String,
        require : true ,
        minlength : 9
    },
    confirmPassword : {
        type: String ,
        require : true ,
        minlength : 9,
        validate : function(){
            return this.password == this.confirmPassword;
        }
    },
    createAte : {
        type: Date,
        default : Date.now()
    }
 } 
 const  UserSchema = new mongoose.Schema(UserSchemaRules)
 const  UserModel  = mongoose.model("UserModel",UserSchema)




 

app.get("/api/users/",cb)
function cb(req,res){
   try{ console.log("excecuting get method")
    let message = "";
    if(Datastored.length===0){
      throw new Error("User not Found")
    }
    else{
        message = Datastored
    }

    res.status(200).json({
        status : "success",
        message,
    })}
    catch(e){
        res.status(400).json({
            status : "failure",
            message : e.message
        })
    }
}
app.use(express.json())
app.use(function(req,res,next){
    if(req.method == "POST"){
        const userdetails = req.body;
        const isEmpty = Object.keys(userdetails).length === 0 ;
        if(isEmpty){
            res.status(400).json({
                status : "failed",
                message : "not allowed to post"
            })
        }
        else{
            next()
        }
    }
    else{
        next()
    }
})
app.post("/api/users/",CreateUserHandler)
async function CreateUserHandler(req,res){
    console.log("excuting post method")
    try{
    const userdetails = req.body;
    const user =  await UserModel.create(userdetails)


    res.status(200).json({
        status : "success",
        message : "posted successfully",
        user : user
    })}
    catch(e){
        res.status(500).json({
            status: "failed",
            message : e.message
        })
    }
}

app.get("/api/users/:userId",getuserById)
async function getuserById(req,res){
    const userId = req.params.userId;
    console.log(userId)
    const details = await UserModel.findById(userId)
    try{
        if(details === "No user fOUND"){
            throw new Error(`user with ${userId} is not Present`)
        }
     else{   
    res.status(200).json({
        status : "success",
        message: details
    })}
}
    catch(e){
        res.status(400).json({
            status:"failure",
            message:e.message
        })
    }}
  function getuserdetails(id){
    const userdetails = Datastored.find(user=>{
        return user.id == id;
    })
    console.log(userdetails)
    if(userdetails == undefined){
        return "No user fOUND";
    }
    else{
        return userdetails;
    }
 }
 app.use(function cb7(req,res,next){
    if(req.method == "PUT"){
        const username = req.body;

        const  isEmpty = Object.keys(username).length===0;
        
        if(isEmpty){
            res.status(400).json({
                status:"failed",
                message:"username should be provided"
            })
    }
    else{
        next();
    }
}
    else{
        next();

    }
 })

app.put("/api/users/:userId",cb5)
function cb5(req,res){
    const userId = req.params.userId;
        const {username} = req.body;

    const userdetails = updateusername(userId,username)

    try{
        if(userdetails === "User not Found"){
           throw new Error(`user with ${userId} is not Present to update`)
        }
        else{
            res.status(200).json({
                status : "success",
                message : userdetails,
            })

        }

    }
    catch(e){
 res.status(400).json({
    status:"failed",
    message:e.message,
 })
    }
}

function updateusername(id,username){
    const user = Datastored.find(user =>{
        return user.id == id;
    })
   if(user == undefined){
    return "User not Found"
   }
   else{
     user.username = username

    return user
   }
}

app.delete("/api/users/:userId",cb6)
function cb6(req,res){
    const userId = req.params.userId;
    const responseonj = deleteuserdetails(userId)
    try{
        if(responseonj === "User not Found"){
           throw new Error("user now found to remove")
        }
        else{
             res.status(200).json({
                status : "success",
                message : "User Deleted Successfully" 
            })
        }
    }
    catch(e){
         res.status(400).json({
                status : "failed",
                message : e.message,
            })

    }
}
function deleteuserdetails(id){
    const ispresent = Datastored.find(user =>(user.id == id))
    if(ispresent == undefined){
        return "User not Found"
    }
    else{
       Datastored = Datastored.filter(item => item.id != id);
        const strDatausers = JSON.stringify(Datastored);
        fs.writeFileSync("./dev-data.json", strDatausers);
        return "User Deleted Successfully";
   }
}
app.use(function cd3(req,res){
    res.status(400).json({
        status : "failed",
        message : "something went wrong"
    })
})
app.listen(PORT,() =>{
    console.log(`server is started at port ${PORT}`)
})