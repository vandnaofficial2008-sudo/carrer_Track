const express = require("express")
const register = require("../controller/register.controller.js")

const router = express.Router()

router.post("/register" , register)

module.exports = router