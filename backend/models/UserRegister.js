import mongoose from "mongoose";

const userRegisterSchema = mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique: true,
        trim: true
    },

    password : {
        type : String,
        required : true,
    },

    email : {
        type : String,
        required : true,
        unique: true,
        
    },

    role: {
        type : String,
        enum : ["admin", "user"],
        default : "user"
    }
})

export const userRegister = mongoose.model("userRegister", userRegisterSchema)
