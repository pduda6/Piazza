const express = require('express')
const router = express.Router()

router.get('/', (req,res)=>{
    res.send('Users')
})

router.get('/piotr', (req,res)=>{
    res.send('Piotr homepage')
})

module.exports = router