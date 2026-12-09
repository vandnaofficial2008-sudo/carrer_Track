const noteModel = require("../models/note.model.js")

async function editNote(req,res)
{
    const {id} = req.body

    const allowed = ["jobType" , "location" , "notes" , "status"]

    const updates = {}

    allowed.forEach((field) => {
        if(req.body[field]!=undefined)
        {
            updates[field] = req.body[field];
        }
    });

    await noteModel.findOneAndUpdate({
        _id : id,
        user : req.user._id
    },{
        $set : updates
    })
    res.status(200).json({
        message : "Note updated successfully..."
    })
}

module.exports = editNote