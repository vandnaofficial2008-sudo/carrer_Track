const noteModel = require("../models/note.model.js")

async function deleteNote(req,res)
{
    const{id} = req.body
    await noteModel.findOneAndDelete({
        _id : id,
        user : req.user._id
    })
    res.status(200).json({
        message : "Note deleted successfully..."
    })
}

module.exports = deleteNote