const express = require('express')
const router = express.Router()

const Comment = require('../models/Comment')
const Post = require('../models/Post')
const verifyToken = require('../verifyToken')


// NEEDS TO SEE ALL THE COMMENTS RELATED TO THE POST

router.get('/:postId/comments', verifyToken, async (req,res)=>{
    try{
        const getComments = await Comment.find()
        res.send(getComments)
    }catch(err){
        res.status(400).send({message:err})
    }
})
router.get('/comments', (req,res)=>{
    res.send('You are in comment section')
})


// Create the comment
router.post('/:postId/comments/create', verifyToken, async(req,res)=>{

    if(Post.post_expiration < new Date()){
        return res.status(400).send('This post is expired')
    }
    const commentData = new Comment({
        username:req.body.username,
        post_title:req.body.post_title,
        comment:req.body.comment,
        date:req.body.date
       
    })

    
    
// Try to add the comment
    try{
        const commentToSave = await commentData.save({_id:req.params.postId})
        res.send(commentToSave)
    }catch(err){
        res.send({messager:err})
    }

})

// Edit comment - NEED TO MATCH THE USERNAME!!!!!!!!!!!!!!!!!!!!!
router.patch('/:postId/comments', verifyToken, async(req, res)=>{
    const commentData = new Comment({
        username:req.body.username,
        post_title:req.body.post_title,
        comment:req.body.comment,
        date:req.body.date
    })
    try{

        const editCommentById = await Comment.updateOne(
            {_id:req.params.postId, 
            username:req.params.username},
                {$set:{
                    username:req.body.username,
                    post_title:req.body.post_title,
                    comment:req.body.comment,
                    date:req.body.date
                }
            })
        res.send(editCommentById)
    }catch(err){
        res.send({message:err})
    }
})

// DELETE comment - NEED TO MATCH USERNAME!!!!!!!!!!!!!!!!!!!!!
router.delete('/:postId/comments', verifyToken, async(req,res)=>{
    try{
        const deleteCommentById = await Comment.deleteOne({_id:req.params.postId, 
            username:req.params.username})
            res.send(deleteCommentById)
    }catch(err){
        res.send({message:err})
    }
})


module.exports = router