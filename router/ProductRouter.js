const {CreateProductHandler,getproductById,deleteproductdata} = require("../Controller/ProductController")
const express = require("express")
const ProductModel = require("../model/ProductModel.js")

const ProductRouter = express.Router()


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

const getProductsDataHandler = async function(req,res ){
    try{
    let  Query= req.query;
       let selectquery = Query.select;
       let sortquery = Query.sort;
        let reqqueryprom =await ProductModel.find()
        if(sortquery){
            let order = sortquery.split(" ")[1]
            let sortparams =sortquery.split(" ")[0]
            
            if(order == "inc"){
                reqqueryprom = reqqueryprom.sort(sortparams)
            }
            else{
                reqqueryprom = reqqueryprom.sort(-sortparams)
            }
        }
        if(selectquery){
            reqqueryprom = reqqueryprom.select(selectquery)
        }
            const result = await reqqueryprom;
            res.status(200).json({
                status:"success",
                message : result
            })
    }
    catch(err){
        res.status(400).json({
            status : "failed",
            message : err.message
        })
    }
}




ProductRouter.delete(":Id",deleteproductdata)
ProductRouter.post("/",checkInput,CreateProductHandler)
ProductRouter.get("/",getProductsDataHandler)
ProductRouter.get("/:Id",getproductById)

module.exports = ProductRouter
