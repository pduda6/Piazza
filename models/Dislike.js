const mongoose = require('mongoose')

const dislikeSchema = mongoose.Schema({
    username:{
        type:String,
        require:true
    },
    dislike_id:{
        type:String,
        require:true
    },
    date:{
        type:Date,
        default:Date.now
    }
})

module.exports = mongoose.model('dislikes', dislikeSchema)