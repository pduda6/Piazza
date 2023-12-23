const express = require('express')
const router = express.Router()

const Like = require('../models/Like')
const Post = require('../models/Post')
const verifyToken = require('../verifyToken')


router.post('/:postId/likes/give', verifyToken, async(req,res)=>{

    try{

        const post = await Post.findById(req.params.postId)
        // checks if the post exists
        if(!post){
            return res.status(404).send({message: "Post does not exist"})
        }
        // user is not allowed to like his posts
        if(post && post.post_owner == req.body.username){
            return res.status(400).send({message: "You cannot like your own post"})
        }
        // user is not allowed to give a like after expiration time
        if(post.post_expiration < new Date()){
            return res.status(400).send('This post is expired')
        }
        
         const existing_like = await Like.findOne({
            postId:req.params.postId,
            username:req.body.username
        })

        if (existing_like){
            return res.status(400).send("You've already liked the post")
        }
       
        const likeData = new Like({
            username:req.body.username,
            date:req.body.date
    })

        const likeToSave = await likeData.save()            //save({_id:req.params.postId})
        res.send(likeToSave)

        post.post_likes +=1
        await post.save()

        const updatePostById = await Post.updateOne(
            {_id:req.params.postId},
            {$set:{
                post_likes:post.post_likes
            }}
        )
        res.send(updatePostById)

    }catch(err){
        res.status(400)//.send({messager:err})
    }
})

router.delete('/likes/:likeId', verifyToken, async (req,res) =>{

    try{
        const likeToDelete = await Like.findById(req.params.likeId)

        if (!likeToDelete){
            return res.status(404).send('No like found')
        }

        const post = await Post.findById(likeToDelete.postId)

        if(post && post.post_owner !== req.body.username){
            return res.send({message:"You cant remove this like"})
        }

        post.post_likes -= 1
        await post.save()

        await likeToDelete.remove()
        res.status(200).send('Like removed')
        
    } catch(err){
        res.status(400).send({message:err})
    }
})

module.exports = router