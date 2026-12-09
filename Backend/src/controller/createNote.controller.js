const noteModel = require("../models/note.model.js")

async function createNote(req,res)
{
    const {company , jobRole , jobType , location , link , status , appliedOn , interviewOn , notes} = req.body
    await noteModel.create({
        user : req.user._id,
        company,
        jobRole,
        jobType,
        location,
        link,
        status,
        appliedOn,
        interviewOn,
        notes
    })
    res.status(201).json({
        message : "Note created successfully..."
    })
}

module.exports = createNote