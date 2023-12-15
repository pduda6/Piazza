const mongoose = require('mongoose')

const TopicSchema = mongoose.Schema({
    topic:{
        type:String,
        required:true
    }
})

module.exports = mongoose.model('topics', TopicSchema)