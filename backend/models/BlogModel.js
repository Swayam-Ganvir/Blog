import mongoose from "mongoose";

const blogSchema = mongoose.Schema({
    title : {
        type : String,
        required : true
    },

    description : {
        type : String,
        required : true
    },

    category : {
        type : String,
        required : true
    },

    views: {
        type : Number,
        default: 0,
    },

    comment: [{
        username: String,
        text : String,
        date :  {type :Date, default:Date.now}
    }],

    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref : "userRegister",
        required : true,
    },

    image : {
        type : String,
    }

}, {timestamps: true});

export const blogs = mongoose.model('Blogs', blogSchema)
