const mongoose=require("mongoose")

const PostSchema=new mongoose.Schema({

title:String,
content:String,
category:String,
date:{
type:Date,
default:Date.now
}

})

module.exports=mongoose.model("Post",PostSchema)