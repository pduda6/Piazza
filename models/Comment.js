const mongoose = require('mongoose')

const commentSchema = mongoose.Schema({
    username:{
        type:String,
        require:true
    },
    post_title:{
        type:String,
        require:true
    },
    comment:{
        type:String,
    //    username:{type: mongoose.Schema.Types.ObjectId, ref:'User'},        // Needs fixing
    //    post_title: { type: mongoose.Schema.Types.ObjectId, ref:'Post'}     // Needs fixing
    },
    date:{
        type:Date,
        default:Date.now
    }
})

module.exports = mongoose.model('comments', commentSchema)