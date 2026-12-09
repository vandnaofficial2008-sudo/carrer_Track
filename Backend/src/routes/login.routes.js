const express = require("express")
const loginController = require("../controller/login.controller")
const logOutController = require("../controller/logout.controller.js")
const {authUser} = require("../middleware/auth.middleware.js")

const router = express.Router()

router.post("/login" , loginController)
router.delete("/logout" , authUser , logOutController)

module.exports = router