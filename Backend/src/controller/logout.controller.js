const blackModel = require("../models/blackList.model.js")

async function logOut(req,res){
    await blackModel.create({
        token : req.cookies.token
    })

    res.clearCookie("token")

    res.status(200).json({
        message : "User logged-out successfully..."
    })
}

module.exports = logOut