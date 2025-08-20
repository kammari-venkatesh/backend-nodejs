

const createFactory = function (ElementModel){
   return  async (req,res) =>{
   try{ console.log("excecuting post method")
    const Elementdetails = req.body
    const Element = await ElementModel.create(Elementdetails)
    let message = "";
    
    res.status(200).json({
        status : "success",
        message:Element
    })}
    catch(e){
        res.status(400).json({
            status : "failure",
            message : e.message
        })
    
}
   }
}


const getAllFactory =  function (ElementModel){
   return async (req,res) =>{  console.log("excuting post method")
    try{
 
        const user  = await ElementModel.find()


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
    }}
}

const getByIdFactory =  function(ElementModel){
   return async (req,res)=>{
     const Id = req.params.Id;
    const details = await ElementModel.findById(Id)

    try{
        if(details === "No product found"){
            throw new Error(`user with ${Id} is not Present`)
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
}


const deleteFactory =  function(ElementModel){
   return async(req,res) =>{ 
    const Id = req.params.Id;
    try{
            const responseonj = await ElementModel.findByIdAndDelete(Id)

      
             res.status(200).json({
                status : "success",
                message : "Element Deleted Successfully" 
            })
        }
    
    catch(e){
         res.status(400).json({
                status : "failed",
                message : e.message,
            })

    }
}}


module.exports = {createFactory,getAllFactory,getByIdFactory,deleteFactory}