const userModel = require("../models/user.model.js")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")

async function login(req,res){
    const {email , password} = req.body
    if(!email || !password)
    {
        return res.status(400).json({
            message : "Something is missing..."
        })
    }
    const found = await userModel.findOne({email : email}).select("+password")
    if(!found)
    {
        return res.status(404).json({
            message : "User not found..."
        })
    }
    const verify = await bcrypt.compare(password , found.password)
    if(!verify)
    {
        return res.status(400).json({
            message : "Invalid password..."
        })
    }

    const token = jwt.sign({email : email , name : found.name} , process.env.JWT_KEY)

    res.cookie("token" , token , {
        httpOnly : true,
        secure : false,
        crossSite : false,
        maxAge : 3*24*60*60*1000
    })

    res.status(201).json({
        message : "User logged in successfully...",
        user : {
            name : found.name,
            email : found.email
        }
    })
}

module.exports = login