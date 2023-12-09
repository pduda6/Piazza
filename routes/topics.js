// Import the libraries
const express = require('express')
const router = express.Router()     // Route

// Create the path/route
router.get('/', (req,res)=>{
    res.send('You are in topics (router)')
})

router.get('/politics', (req, res)=>{
    res.send('#politics')
})

module.exports = router            // Export the router



// Dodać wyświetlanie postów ze względu na topic