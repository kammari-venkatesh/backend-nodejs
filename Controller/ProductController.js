const ProductModel = require("../model/ProductModel") 
const {createFactory,getAllFactory,getByIdFactory,deleteFactory} = require('../utility/crudFactory')                                                     

const CreateProductHandler = createFactory(ProductModel)
const getProductsData = getAllFactory(ProductModel)
const getproductById = getByIdFactory(ProductModel)
const deleteproductdata = deleteFactory(ProductModel)



module.exports = {CreateProductHandler,getProductsData,getproductById,deleteproductdata}