const express = require("express")
const {getuserById,getusersData,CreateUserHandler,deleteuserdata} = require("../Controller/UserController")
const UserRouter = express.Router()

const checkInput = function(req,res,next){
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
}



UserRouter.get("/",getusersData)
UserRouter.post("/",checkInput,CreateUserHandler)
UserRouter.get("/:Id",getuserById)
UserRouter.delete("/:Id",deleteuserdata)

module.exports = UserRouter