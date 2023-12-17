// 1. Import the libraries

const express = require('express')  
const app = express()                                   // create express app
const mongoose = require('mongoose')                    // create the database
require('dotenv/config')
const bodyParser = require('body-parser')


const topicRoute = require('./routes/topics')           // topics file path
const postRoute = require('./routes/posts')             // posts file path
const userRoute = require('./routes/users')
const authRoute = require('./routes/auth')
const commentRoute = require('./routes/comments')     
const likeRoute = require('./routes/likes')
const dislikeRoute = require('./routes/dislikes')


// 2. Create the middleware
app.use(bodyParser.json())
app.use('/topics', topicRoute)                          // go directely to the topicRoute
app.use('/posts', postRoute)
app.use('/users', userRoute)
app.use('/user', authRoute)
app.use('/posts', commentRoute)                         // SUBSTITUTE WITH /comments IF NECESSARY
app.use('/posts', likeRoute)
app.use('/posts', dislikeRoute)
//app.use('/likes', likeRoute)

// 3. Create a route
app.get('/', (req, res)=>{
    res.send('Piazza!')
})

// connect to the databasee
mongoose.connect(process.env.DB_CONNECTOR).then(() => { 
    console.log('mongoDB is connected...')})

// 4. Create the server
app.listen(3000, ()=>{
    console.log('Server is up and running!')
})