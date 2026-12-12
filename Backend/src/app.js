require('dotenv').config()
const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors");
const connectDB = require('./db/db.js')

const register = require("./routes/register.route.js")
const login = require("./routes/login.routes.js")
const notes = require("./routes/note.routes.js")
const getUser = require("./routes/getUser.routes.js")

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use(cors({
    origin : [
        "https://carrer-track.vercel.app",
        "http://localhost:5173"
    ],
    credentials : true
}))

app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        res.status(500).json({ message: "Database connection failed" });
        throw err;
    }
});

app.use("/api/auth" , register)
app.use("/api/auth" , login)
app.use("/api/note" , notes)
app.use("/api/auth" , getUser)

module.exports = app;