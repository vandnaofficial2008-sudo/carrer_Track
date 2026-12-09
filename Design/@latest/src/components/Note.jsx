import React from 'react'

const Note = ({note}) => {
  return (
    <div className='note-container'>
      <div className='show-notes'>
        <div className='company-header'>
            <h2>{note.company}</h2>
            <p>{note.status}</p>
        </div>
        <div className='extra-info'>
            <p>Job role : {note.jobRole}</p>
            <p>Job type : {note.jobType}</p>
            <p>Location : {note.location}</p>
        </div>
        <div className='post-link'>
            <a href={note.link} target='_blank' rel='noopener noreferrer'>{note.link}</a>
        </div>
        <div className='impDates'>
            <p>Applied on : {new Date(note.appliedOn).toLocaleDateString("en-IN" , {
                day : "numeric",
                month : "short",
                year : "numeric",
                timezone : "UTC"
            })}</p>
            <p>Interview on : {new Date(note.interviewOn).toLocaleDateString("en-IN", {
                day : "numeric",
                month : "short",
                year : "numeric",
                timezone : "UTC"
            })}</p>
        </div>
        <p>{note.notes}</p>
      </div>
    </div>
  )
}

export default Note
