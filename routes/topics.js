// Import the libraries
const express = require('express')
const router = express.Router()     // Route

const Topic = require('../models/Topic')
const Post = require('../models/Post')
const verifyToken = require('../verifyToken')

router.get('/', verifyToken, async (req,res)=>{
    
    try{
        const getTopics = await Topic.find(req.body.post_topic)//.limit(5)
        res.send(getTopics)
    }catch(err){
        res.status(400).send({message:err})
    }
})

// Be mindful of the letter case when using the topic in URL
router.get('/:post_topic', verifyToken, async (req, res)=>{

    try{
        const getPostsByTopic = await Post.find({post_topic:req.params.post_topic})
        res.send(getPostsByTopic).status(200)
    }catch(err){
        res.status(400).send({message:err})
    }
})

module.exports = router            // Export the router