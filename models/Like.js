const mongoose = require('mongoose')

const likeSchema = mongoose.Schema({
    username:{
        type:String,
        require:true
    },
    like_id:{
        type:String,
        require:true
    },
    date:{
        type:Date,
        default:Date.now
    }
})

module.exports = mongoose.model('likes', likeSchema)