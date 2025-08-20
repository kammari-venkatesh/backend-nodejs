
const mongoose = require("mongoose");
const { validate } = require("./model/UserModel");
 const ProductSchemaRules = {
    name :{
        type : String,
        require : [true , "Kindly Provide name"],
        unique : [true , "name should be unique"],
        maxlength : [50 , "name should be less than 50"]
    },
    price : {
        type : Number,
        require : [true , "Kindly Provide price"],
        validate : {validator : function(){
            return this.price >0;

        },
        message : "price should not be negative"
    }},
    categories : {
        type: String,
        require : true
    } ,
    AverageRating : Number,
    discountPrice : {
        type: Number , 
        validate : {
            validator : function(){
                return this.discountPrice < this.price

            },
            message : "discount should be less than actual price"

        }
    }

 } 
 const  ProductSchema = new mongoose.Schema(ProductSchemaRules)
 const  ProductModel  = mongoose.model("ProductModel",ProductSchema)

module.exports =  ProductModel;