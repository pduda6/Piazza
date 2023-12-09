const express = require('express')
const router = express.Router()

const Comment = require('../models/Comment')
const Post = require('../models/Post')
const verifyToken = require('../verifyToken')


router.get('/', verifyToken, async (req,res)=>{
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
    const commentData = new Comment({
        username:req.body.username,
        post_title:req.body.post_title,
        comment:req.body.comment,
        date:req.body.date
       
    })
 
    try{
        const commentToSave = await commentData.save({_id:req.params.postId})
        res.send(commentToSave)
    }catch(err){
        res.send({messager:err})
    }

})

module.exports = router