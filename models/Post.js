const mongoose = require('mongoose')
//const Like = require('likes')

const PostSchema = mongoose.Schema({
    post_title:{
        type:String,
        required:true
    },
    post_topic:{
        type:String,
        required:true
    },
    post_timestamp:{
        type:Date,
        default:Date.now
    },
    post_text:{
        type:String,
        required:true
    },
    post_expiration:{
        type:Date
    },
    post_status:{
        type:String,
        enum: ['active', 'expired']
    },
    post_owner:{
        type:String,
        required:true
    },
    post_likes:{
        type:Number,
        default: 0
    },
    post_dislikes:{
        type:Number,
        default: 0
    },
    post_comments:{
        type:String
    }
})

module.exports = mongoose.model('posts', PostSchema)