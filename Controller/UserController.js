
const UserModel = require("../model/UserModel");

const {createFactory,getAllFactory,getByIdFactory,deleteFactory} = require('../utility/crudFactory')                                                     
const getusersData = getAllFactory(UserModel) 
const CreateUserHandler = createFactory(UserModel)
const getuserById = getByIdFactory(UserModel)
const deleteuserdata = deleteFactory(UserModel)





module.exports = {getuserById,getusersData,CreateUserHandler,deleteuserdata}