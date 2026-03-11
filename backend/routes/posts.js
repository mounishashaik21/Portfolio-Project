const router=require("express").Router()
const Post=require("../models/Post")

router.get("/",async(req,res)=>{
const posts=await Post.find()
res.json(posts)
})

router.post("/",async(req,res)=>{
const post=new Post(req.body)
await post.save()
res.json(post)
})

router.delete("/:id",async(req,res)=>{
await Post.findByIdAndDelete(req.params.id)
res.json({message:"Deleted"})
})

router.put("/:id", async (req, res) => {
try {

const updatedPost = await Post.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true }
);

res.json(updatedPost);

} catch (err) {
res.status(500).json({ error: err.message });
}
})
module.exports=router
