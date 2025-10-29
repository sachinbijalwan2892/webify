const mongoose=require('mongoose');

const dbConnect=async ()=>{
    try{
     await mongoose.connect(process.env.MONGO_URI)
      console.log("MongoDB connection succesfull")
    }
    catch(error)
    {
        console.error("MongoDB connection error failed", error.message);
        process.exit(1);
    }
}

module.exports=dbConnect;