// Import the libraries
const express = require('express')
const router = express.Router()             // Route

const Post = require('../models/Post')      // Create the path/route
//const { verify } = require('jsonwebtoken')
const verifyToken = require('../verifyToken')

// GET (Get all the data)
router.get('/', verifyToken, async (req,res)=>{
    
    try{
        const getPosts = await Post.find()//.limit(5)
        res.send(getPosts)
    }catch(err){
        res.status(400).send({message:err})
    }
})
router.get('/posts', (req, res)=>{
    res.send('You are in posts (router)')
})


// GET (Get the data by ID)
router.get('/:postId', verifyToken, async(req,res)=>{

    try{
        const getPostsById = await Post.findById(req.params.postId)
        res.send(getPostsById)
    }catch(err){
        res.send({message:err})
    }

})

// POST (Create the data)
router.post('/', verifyToken, async(req,res)=>{
    //console.log(req.body)

    const postData = new Post({
        // extract the data
        // map to the model of post
        post_title:req.body.post_title,
        post_topic:req.body.post_topic,
        post_timestamp:req.body.post_timestamp,
        post_text:req.body.post_text,
        post_expiration:req.body.post_expiration,
        post_status:req.body.post_status,
        post_owner:req.body.post_owner,
        post_likes:req.body.post_likes,
        post_dislikes:req.body.post_dislikes,
        post_comments:req.body.post_comments
    })
    // try to insert the data to the database
    try{
            const postToSave = await postData.save()
            res.send(postToSave)
    }catch(err){
        res.send({messager:err})
    }
})

// PATCH (Update the data)
router.patch('/:postId', verifyToken, async(req, res)=>{

    const postData = new Post({
        // extract the data
        post_title:req.body.post_title,
        post_topic:req.body.post_topic,
        post_timestamp:req.body.post_timestamp,
        post_text:req.body.post_text,
        post_expiration:req.body.post_expiration,
        post_status:req.body.post_status,
        post_owner:req.body.post_owner,
        post_likes:req.body.post_likes,
        post_dislikes:req.body.post_dislikes,
        post_comments:req.body.post_comments
    })
    try{
        
        const updatePostById = await Post.updateOne(
            {_id:req.params.postId},                     // match the id with the id of the post
            {$set:{                                     // set the data to the new post data
                post_title:req.body.post_title,
                post_topic:req.body.post_topic,
                post_timestamp:req.body.post_timestamp,
                post_text:req.body.post_text,
                post_expiration:req.body.post_expiration,
                post_status:req.body.post_status,
                post_owner:req.body.post_owner,
                post_likes:req.body.post_likes,
                post_dislikes:req.body.post_dislikes,
                post_comments:req.body.post_comments
                }
            })
        res.send(updatePostById)                        // check if it works
    }catch(err){
        res.send({message:err})
    }
})


//  DELETE (Delete the data) !!! AVOID DELETING THE DATA!!!
router.delete('/:postId', verifyToken, async(req,res)=>{
    try{
        const deletePostById = await Post.deleteOne({_id:req.params.postId})            // delete the post that match the post id
        res.send(deletePostById)

    }catch(err){
        res.send({message:err})
    }
})

module.exports = router            // Export the router