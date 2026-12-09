const userModel = require("../models/user.model.js")

async function getUser(req,res)
{
    res.status(200).json({
        message : "User found",
        data : {
            name : req.user.name,
            email : req.user.email
        }
    })
}

module.exports = getUser