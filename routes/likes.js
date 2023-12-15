const express = require('express')
const router = express.Router()

const Like = require('../models/Like')
const Post = require('../models/Post')
const verifyToken = require('../verifyToken')


router.post('/:postId/likes/give', verifyToken, async(req,res)=>{
    const likeData = new Like({
        username:req.body.username.required,
        date:req.body.date
    })
    try{
        const likeToSave = await likeData.save()            //save({_id:req.params.postId})
        res.send(likeToSave)

        const updatePostById = await Post.updateOne(
            {_id:req.params.postId},
            {$set:{
                post_likes:req.body.post_likes
            }}
        )
        res.send(updatePostById)

    }catch(err){
        res.send({messager:err})
    }
})

module.exports = router