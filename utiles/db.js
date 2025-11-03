const mongoose=require('mongoose');
module.exports.dbConnect=async()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/ecommerce1",{useNewURLParser:true})
//        await mongoose.connect("mongodb://127.0.0.1:27017/ecommerce",{useNewURLParser:true})
  
        
        //await mongoose.connect(process.env.DB_URL,{useNewURLParser:true})
        console.log("Database connected..")
    }catch(error){
        console.log("error in db connect.....")
        console.log(error.message)

    }
}