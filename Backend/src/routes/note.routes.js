const express = require("express")

const createNote = require("../controller/createNote.controller")
const deleteNote = require("../controller/deleteNote.controller.js")
const getNotes = require("../controller/getNote.controller.js")
const editNote = require("../controller/updateNote.controller.js")
const {authUser} = require("../middleware/auth.middleware.js")

const router = express.Router()

router.post("/create" , authUser , createNote)
router.delete("/delete" , authUser , deleteNote)
router.get("/fetch" , authUser , getNotes)
router.patch("/edit" , authUser , editNote)

module.exports = router