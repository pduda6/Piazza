const joi = require('joi')

const registerValidation = (data) => {
    const schemValidation = joi.object({
        username:joi.string().required().min(3).max(25),
        email:joi.string().required().min(6).max(256).email(),
        password:joi.string().required().min(8).max(1024)
    })
    return schemValidation.validate(data)
}

const loginValidation = (data) => {
    const schemValidation = joi.object({
    
        email:joi.string().required().min(6).max(256).email(),
        password:joi.string().required().min(8).max(1024)
    })
    return schemValidation.validate(data)
}

module.exports.registerValidation = registerValidation
module.exports.loginValidation = loginValidation