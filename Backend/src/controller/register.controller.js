const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")

async function Register(req , res){
    const {name , email , password} = req.body
    if(!name || !email || !password){
        return res.status(400).json({
            message : "All fields are required"
        })
    }

    const find = await userModel.findOne({email : email})
    if(find)
    {
        return res.status(400).json({
            message : "User alredy registered"
        })
    }

    const token = jwt.sign({email : email, name : name}, process.env.JWT_KEY)

    res.cookie("token" , token , {
        httpOnly : true,
        secure : false,
        crossSite : false,
        maxAge : 3*24*60*60*1000
    })

    const user = await userModel.create({
        name : name,
        email : email,
        password : password
    })

    res.status(201).json({
        message : "User registered successfully!",
        user_data : {
            id : user._id,
            name : user.name,
            email : user.email
        }
    })
}

module.exports = Register