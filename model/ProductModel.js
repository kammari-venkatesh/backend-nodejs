const mongoose = require("mongoose");

const validCategories = ["Electronics", "Clothing", "Accessories", "Audio"];

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Kindly provide name"],
        unique: [true, "Name should be unique"],
        maxlength: [50, "Name should be less than 50 characters"]
    },
    price: {
        type: Number,
        required: [true, "Kindly provide price"],
        validate: {
            validator: function() {
                return this.price > 0;
            },
            message: "Price should be greater than 0"
        }
    },
    categories: {
        type: [String], 
        required: [true, "At least one category is required"]
    },
    AverageRating: {
        type: Number,
        min: [0, "Rating cannot be negative"],
        max: [5, "Rating cannot exceed 5"]
    },
    discountPrice: {
        type: Number,
        validate: {
            validator: function() {
                return this.discountPrice < this.price;
            },
            message: "Discount should be less than actual price"
        }
    },
    description: {
        type: String,
        required: [true, "You should provide a description"],
        maxlength: [2000, "Description should not exceed 2000 characters"]
    },
    stock_quantity: {
        type: Number, 
        required: [true, "Stock quantity is required"],
        min: [0, "Stock quantity cannot be negative"]
    },
    brand: {
        type: String,
        required: [true, "Enter brand name"]
    }
});


ProductSchema.pre("save", function(next) {
    const product = this;
    const invalidCategoriesArr = product.categories.filter(item => !validCategories.includes(item));

    if (invalidCategoriesArr.length > 0) {
        const err = new Error(`Invalid categories: ${invalidCategoriesArr.join(", ")}`);
        return next(err);
    }
    next();
});

const ProductModel = mongoose.model("ProductModel", ProductSchema);
module.exports = ProductModel;
