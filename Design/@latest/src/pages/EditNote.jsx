import axios from 'axios';
import React, { useState } from 'react'
import { useLocation } from "react-router-dom";
import UserNav from '../components/UserNav';

const EditNote = ({user, setUser}) => {
    const location = useLocation();
    const note = location.state?.note;
    const[isLoading , setIsLoading] = useState(false);
    const[noteData, setNoteData] = useState({
        jobType : note?.jobType,
        location : note?.location,
        status : note?.status,
        notes : note?.notes
    })
    function handleChange(e){
        const{name, value} = e.target
        setNoteData((prev)=>({...prev, [name]:value}))
    }
    async function handleSubmit(){
        setIsLoading(true)
        try{
            e.preventDefault()
            const resp = await axios.patch("http://localhost:3000/api/note/edit", {...noteData, id : note._id, withCredentials:true})
            console.log(resp)
            console.log(note)
        }
        catch(err)
        {
            if(err.response)
            {
                console.log(err.response.data.message)
            }
            else
            {
                console.log("Server error 💀")
            }
        }
        finally{
            setIsLoading(false)
        }
    }
  return (
    <div className="create-note-page">
        <UserNav user={user} setUser={setUser}/>
        <div className="create-note-card">
            <form className="create-note-form" onSubmit={handleSubmit}>
                <input type="text" name="company" value={note?.company} placeholder="e.g Google" disabled/>

                <input type="text" name="jobRole" value={note?.jobRole} placeholder="e.g SDE-1" disabled/>

                <select name="jobType" value={noteData.jobType} onChange={handleChange}>
                    <option value="remote">Remote</option>
                    <option value="located">Located</option>
                </select>

                <input type="text" name="location" value={noteData.location} placeholder="e.g Bangalore" onChange={handleChange}/>

                <input type="text" name="link" value={note?.link} placeholder="Post link" disabled/>

                <select name="status" value={noteData.status} onChange={handleChange}>
                    <option value="Saved">Saved</option>
                    <option value="Applied">Applied</option>
                    <option value="Assessment">Assessment</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>

            <div className='dates'>
                <div className='applied'>
                    <label>Applied On</label>
                    <input type="date" name="appliedOn" value={note?.appliedOn.split("T")[0]||""} disabled/>
                </div>
                <div className='interview'>
                    <label>Interview On</label>
                    <input type="date" name="interviewOn" value={note?.interviewOn.split("T")[0]||""} disabled/>
                </div>
            </div>

            <textarea rows="10" name='notes'>Something you wanna remember...</textarea>

            <button type="submit" disabled={isLoading}>
                {isLoading ? "Editing..." : "Edit Note"}
            </button>
        </form>
        </div>
    </div>
  )
}

export default EditNote
