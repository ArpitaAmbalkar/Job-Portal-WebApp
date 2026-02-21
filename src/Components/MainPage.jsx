import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function MainPage() {
    let navigate=useNavigate();
  return (
    <div className="mainpage">
    <div className="main-left">
        <h1>Welcome to Job Portal</h1>
    <p>For managing your Jobs</p>
    <p>Track your job applications and progress !!</p>
    <div className="btns">
    <button onClick={()=>navigate("/signup")}>Get Started</button>
    
    </div>
    
    </div>
    <div className="main-right">
        <img src="https://img.freepik.com/free-vector/job-search-concept-illustration_114360-7895.jpg?w=740&t=st=1687944417~exp=1687945017~hmac=0c8e1a9b2c3d9e4f1a0b8c6e5f1a2b3c4d5e6f7g8h9i0j" alt="job search" /> 
    </div>
    </div>
  )
}
