const express = require('express')
const router = express.Router()

const Like = require('../models/Dislike')
const Post = require('../models/Post')
const verifyToken = require('../verifyToken')


router.post('/:postId/dislikes/give', verifyToken, async(req,res)=>{

    try{

        const post = await Post.findById(req.params.postId)

        if(post && post.username == req.body.username){
            return res.status(400).send({messager:err})
        }

        const dislikeData = new Like({
            username:req.body.username.required,
            date:req.body.date
    })

        const existing_dislike = await dislike.findOne({
            postId:req.params.postId,
            username:req.body.username
        })

        if (existing_dislike){
            return res.status(400).send("You've already liked the post")
        }

        if(post.post_expiration < new Date()){
            return res.status(400).send('This post is expired')
        }
    
        const dislikeToSave = await likeData.save()            //save({_id:req.params.postId})
        res.send(dislikeToSave)

        post.post_dislikes +=1
        await post.save

        const updatePostById = await Post.updateOne(
            {_id:req.params.postId},
            {$set:{
                post_dislikes:req.body.post_likes
            }}
        )
        res.send(updatePostById)

    }catch(err){
        res.send({messager:err})
    }
})

module.exports = router