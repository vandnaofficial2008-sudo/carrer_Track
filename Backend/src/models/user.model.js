const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        lowercase : true,
        trim : true,
        required : true
    },
    email : {
        type : String,
        trim : true,
        match : [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/ , "Enter a valid e-mail"],
        unique : [true , "Email already registered..."],
        lowercase : true
    },
    password : {
        type : String,
        unique : [true , "This password can't be used..."],
        trim : true,
        minlength : [6 , "Minimum 6 characters needed..."],
        select : false
    }
})

userSchema.pre("save" , async function(){
    if(!this.isModified("password"))
    {
        return
    }
    const hashed = await bcrypt.hash(this.password , 10);
    this.password = hashed;
})

const userModel = mongoose.model("users" , userSchema)

module.exports = userModel