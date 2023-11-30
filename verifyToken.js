const jsonwebtoken = require('jsonwebtoken')


// Takes the token from the header and checks if the token is valid, if not it denies the access
function auth(req,res,next){
    const token = req.header('auth-token')
    if(!token){
        return res.status(401).send({message:'Access denied'})
    } 
    try {
        const verified = jsonwebtoken.verify(token,process.env.TOKEN_SECRET)        // Check if the token is valid
        req.user = verified
        next()

    } catch(err){
        return res.status(401).send({message:'Invalid token'})
    }
}

module.exports = auth