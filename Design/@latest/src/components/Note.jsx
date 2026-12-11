import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Note = ({note, setData, data}) => {
    const navigate = useNavigate()
    async function handleDelete(id)
        {
            try{
                await axios.delete(`${import.meta.env.VITE_API_URL}/api/note/delete`,{data : {id} ,withCredentials : true})
                await setData(data.filter((d)=>{(d?._id!=id)}))
            }
            catch(err)
            {
                if(err.response)
                {
                    console.log("error")
                    console.log(err.response.data.message)
                }
                else
                {
                    console.log(err)
                    console.log("Error occured...")
                }
            }
        }
  return (
    <div className='note-container'>
      <div className='show-notes'>
        <div className='company-header'>
            <h2>{note.company}</h2>
            <div className='note_edit_delete'>
                <p>{note.status}</p>
                <button className='delete_button' onClick={()=>handleDelete(note._id)}>Delete</button>
                <button className='edit_button' onClick={()=>navigate("/edit", {state : {note : note}})}>Edit</button>
            </div>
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
