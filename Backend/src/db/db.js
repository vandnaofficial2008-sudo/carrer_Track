const mongoose = require("mongoose")

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_DB);
        console.log("Connected to dataBase...")
    }
    catch(err)
    {
        console.log("Not able to connect to DB!...");
        console.log(err);
    }
}

module.exports = connectDB()