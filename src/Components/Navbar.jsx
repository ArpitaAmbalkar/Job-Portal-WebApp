import React from 'react'
import UserContext from './UserContext';
import profileIcon from "../assets/Profile_icon.jpg";
import { useNavigate } from 'react-router-dom';
import Addjob from './Addjob';  
import Viewjob from './Viewjob';
import Profile from './Profile';
export default function Navbar() {
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    let navigate=useNavigate();
  return (
    <div className="navbar">
      <div className="nav-left">
        <h2>Welcome {currentUser?.name || "User"} !!</h2>
      </div>

      <ul className="nav-right">
        <li onClick={() => navigate("/dashboard/view")}>Jobs</li>
        <li onClick={() => navigate("/dashboard/add")}>Add Job</li>
        <li>
          <button onClick={() => navigate("/dashboard/profile")}>
            <img src={profileIcon} alt="Profile" />
          </button>
        </li>
      </ul>
    </div>
  )
}
