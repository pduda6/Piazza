const express = require('express')
const router = express.Router()

const Post = require('../models/Post')
const verifyToken = require('../verifyToken')
const Dislike = require('../models/Dislike')


router.post('/:postId/dislikes/give', verifyToken, async(req,res)=>{

    try{

        const post = await Post.findById(req.params.postId)
        // checks if the post exists
        if(!post){
            return res.status(404).send({message: "Post does not exist"})
        }
        // user is not allowed to dislike his posts
        if(post && post.post_owner == req.body.username){
            return res.status(400).send({message: "You cannot dislike your post"})
        }
        // user is not allowed to give a dislike after expiration time
        if(post.post_expiration < new Date()){
            return res.status(400).send('This post is expired')
        }
       
        const existing_dislike = await Dislike.findOne({
            postId:req.params.postId,
            username:req.body.username
        })
        
        if (existing_dislike){
            return res.status(400).send("You've already disliked the post")
        }
        const dislikeData = new Dislike({
            username:req.body.username,
            date:req.body.date
    })
    
        const dislikeToSave = await dislikeData.save()            //save({_id:req.params.postId})
        res.send(dislikeToSave)

        post.post_dislikes -=1
        await post.save()

        const updatePostById = await Post.updateOne(
            {_id:req.params.postId},
            {$set:{
                post_dislikes:post.post_dislikes
            }}
        )
        res.send(updatePostById)

    }catch(err){
        res.status(400)//send({messager:err})
    }
})

router.delete('/dislikes/:dislikeId', verifyToken, async (req,res) =>{

    try{
        const dislikeToDelete = await Like.findById(req.params.likeId)

        if (!dislikeToDelete){
            return res.status(404).send('No dislike found')
        }

        const post = await Post.findById(dislikeToDelete.postId)

        if(post && post.post_owner !== req.body.username){
            return res.send({message:"You cant remove this dislike"})
        }

        post.post_dislikes += 1
        await post.save()

        await dislikeToDelete.remove()
        res.status(200).send('Dislike removed')
        
    } catch(err){
        res.status(400).send({message:err})
    }
})

module.exports = router