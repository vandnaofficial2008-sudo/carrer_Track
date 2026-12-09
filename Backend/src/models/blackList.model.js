const mongoose = require("mongoose")

const blackListSchema = new mongoose.Schema({
    token : {
        type : String,
        unique : [true , "Token should be unique..."],
        required : [true , "Token is required..."]
    }
} , {
    timestamps : true
})

blackListSchema.index({createdAt : 1} , {
    expireAfterSeconds : 60*60*24*3
})

const blackModel = mongoose.model("blackModel" , blackListSchema)

module.exports = blackModel