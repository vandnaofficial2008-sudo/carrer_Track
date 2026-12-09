const noteModel = require("../models/note.model.js")

async function getNotes(req,res)
{
    const notes = await noteModel.find({
        user : req.user._id
    })
    res.status(200).json({
        message : "Fetched all notes successfully...",
        notes : notes
    })
}

module.exports = getNotes