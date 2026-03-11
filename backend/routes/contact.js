const router=require("express").Router()
const Message=require("../models/Message")

router.post("/",async(req,res)=>{
const msg=new Message(req.body)
await msg.save()
res.json(msg)
})
router.get("/",async(req,res)=>{
const messages=await Message.find()
res.json(messages)
})

module.exports=router