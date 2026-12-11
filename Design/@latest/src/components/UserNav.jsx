import axios from 'axios';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const UserNav = ({user, setUser}) => {
    const navigate = useNavigate()
    async function handleLogOut(){
        try{
            await axios.delete(`${import.meta.env.VITE_API_URL}/api/auth/logOut`, {withCredentials : true});
            setUser(null);
        }
        catch(err)
        {
            if(err.response)
            {
                alert(err.response.data?.message || "Logout failed...")
            }
            else
            {
                console.log(err)
                alert("Couldn't log out! Please try again...")
            }
        }
    }
  return (
    <div>
      <div className="user-profile">
            <div className="user-avatar">
                {user?.name.charAt(0).toUpperCase()}
            </div>

            <p className="user-name">{user?.name}</p>

            <select className="profile-dropdown"
                defaultValue=""
                onChange={(e)=>{
                    if(e.target.value=="logOut")
                    {
                        handleLogOut();
                    }
                    if(e.target.value=="show_notes")
                    {
                        navigate('/see-notes');
                    }
                    if(e.target.value=="write_notes")
                    {
                        navigate("/createNote")
                    }
                    if(e.target.value=="user_data")
                    {
                        navigate("/my-account")
                    }
                }}
            >
                <option value="" disabled>Account</option>
                <option value="write_notes">Write Notes</option>
                <option value="show_notes">My Notes</option>
                <option value="user_data">My Info</option>
                <option value="logOut">Log out</option>
            </select>
        </div>
    </div>
  )
}

export default UserNav
