const mongoose = require("mongoose")

const noteSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "user",
        required : [true , "User not registered/logged-in"]
    },
    company : {
        type : String,
        required : [true , "Company is required"],
        trim : true
    },
    jobRole : {
        type : String,
        required : true,
        trim : true
    },
    jobType : {
        type : String,
        enum : ["remote", "located"],
        required : true
    },
    location : {
        type : String,
        required : true,
        trim : true
    },
    link : {
        type : String,
        trim : true,
        lowercase : true,
        required : true,
        match : [/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,'Please enter a valid URL']
    },
    status : {
        type : String,
        enum: ["Saved","Applied","Assessment","Interview","Offer","Rejected"],
        required : [true , "Status of application is required..."]
    },
    appliedOn : {
        type : Date,
        required : [true , "Applied date is required"],
        max : [Date.now , "Date can't exceed today!"]
    },
    interviewOn : {
        type : Date,
        min : [Date.now , "Interview can be today or in future!"]
    },
    notes : {
        type : String
    }
})

const notesModel = mongoose.model("notesModel" , noteSchema)

module.exports = notesModel