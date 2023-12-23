const express = require('express')
const router = express.Router()

const User = require('../models/User')
const {registerValidation, loginValidation} = require('../validations/validation')

const bcryptjs = require('bcryptjs')
const jsonwebtoken = require('jsonwebtoken')


// Registering new user
router.post('/register', async(req,res)=>{

    // Validation and checking the user input
    const {error} = registerValidation(req.body)

    if(error){

        res.status(400).send({message:error['details'][0]['message']})                 // Extracts the error message, [0] Extracts the brackets
    }


    // Checking if the user exists
    const userExists = await User.findOne({email:req.body.email})

    if(userExists){
        return res.status(400).send({message:'User already exists'})
    }

    const salt = await bcryptjs.genSalt(5)                                              // Generate complexity of the key
    const hashedPassword = await bcryptjs.hash(req.body.password, salt)                 // Gives back the hashed representation of the body  

    const user = new User({                                                             // Inserts the data
        username:req.body.username,
        email:req.body.email,
        password:hashedPassword
    })
    try{
        const savedUser = await user.save()
        res.send(savedUser)
    } catch(err){
        res.status(400).send({message:err})
    }
})


// User login
router.post('/login', async(req,res)=>{
    const {error} = loginValidation(req.body)

    if(error){

        res.status(400).send({message:error['details'][0]['message']})                 // Extracts the error message, [0] Extracts the brackets
    }

    // Validation 2 - check if the user exists
    const user = await User.findOne({email:req.body.email})

    if(!user){
        return res.status(400).send({message:'User does not exist'})
    }

    // Validation 3 - check the user's password 
    const passwordValidation = await bcryptjs.compare(req.body.password, user.password)
    if(!passwordValidation){
        return res.status(400).send({message:'Password is incorrect'})
    }
    
    // Generate an auth-token 
    const token = jsonwebtoken.sign({_id:user._id}, process.env.TOKEN_SECRET)           // use the user id to generate individual token
    res.header('auth-token', token).send({'auth-token':token})                          // send token in the response and set the header to the token
})

module.exports = router