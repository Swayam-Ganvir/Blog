import mongoose from "mongoose";

const url = "mongodb://localhost:27017/blogDB"
export const dbConnect = async () =>{
    try{
        mongoose.connect(url)
        console.log("db connected succesfully")
    }catch(error){
        console.log(error)
    }
}




