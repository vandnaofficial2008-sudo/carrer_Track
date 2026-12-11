const app = require("./src/app.js")
const connectDB = require("./src/db/db.js")

app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        res.status(500).json({ message: "Database connection failed" });
    }
});

app.listen(3000 , ()=>{
    console.log("Listening at port 3000...")
})