import React from 'react'
import { useNavigate } from 'react-router-dom';
export default function Profile() {
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    let navigate=useNavigate();
    let handleLogout=()=>{
        localStorage.removeItem("currentUser");
        navigate("/");
    }
  return (
    <div className="profile">
        
        <div className="profile-card">
            <h2>Profile Page</h2>
            <label>Name:</label>
            <input type="text" value={currentUser?.name || "User Name"} disabled />
            <label>Email:</label>
            <input type="email" value={currentUser?.email || "User Email"} disabled />
            <label>Password:</label>
            <input type="password" value={currentUser?.password || "User Password"} disabled />
            <button onClick={handleLogout}>Logout</button>
        </div>
    </div>
  )
}
