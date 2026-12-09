const express = require("express")
const getUserController = require("../controller/getUser.controller.js")
const {authUser} = require("../middleware/auth.middleware.js")

const router = express.Router()

router.get("/getUser" , authUser , getUserController)

module.exports = router