const jwt = require("jsonwebtoken")
const userModel = require("../models/user.model.js")
const blackModel = require("../models/blackList.model.js")

async function authUser(req,res,next){
    const token = req.cookies.token
    if(!token)
    {
        return res.status(400).json({
            message : "User not logged in"
        })
    }

    const findBlack = await blackModel.findOne({token : token})
    if(findBlack)
    {
        return res.status(400).json({
            message : "Token blacklisted..."
        })
    }

    try{
        const decoded = jwt.verify(token , process.env.JWT_KEY)

        if(!decoded)
        {
            return res.status(400).json({
                message : "Invalid token..."
            })
        }

        const user = await userModel.findOne({email : decoded.email})

        req.user = user

        next()
    }
    catch(err)
    {
        console.log(err)
        return res.status(400).json({
            message : "Some error in token..."
        })
    }
}

module.exports = {authUser}