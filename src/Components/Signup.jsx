import { useContext, useEffect } from "react";
import React from 'react'
import cartoonVideo from "../assets/vecteezy_cartoon-man-using-laptop_52003693.mov";
import UserContext from './UserContext';
import { useNavigate } from "react-router-dom";

export default function Signup() {

   
    let {currentUser, setCurrentUser} = useContext(UserContext);
    let navigate=useNavigate();
    function handleSignup(e){
        e.preventDefault();
        setCurrentUser({name:currentUser.username,email:currentUser.email,password:currentUser.password});
        navigate("/dashboard");
    }
    useEffect(()=>{
    localStorage.setItem("currentUser",JSON.stringify(currentUser));
   },[currentUser]);
  return (
    <div className="signup">
    <div className="sign-main">
        <div className="sign-left">
  <video 
    src={cartoonVideo}
    autoPlay 
    loop 
    muted 
   
  />
</div>
    <form className="sign-right" onSubmit={handleSignup}>
     <h1>Signup Page</h1>
     <label >Username :</label>
    <input id="username" type="text" value={currentUser?.username || "" } onChange={(e)=>setCurrentUser({...currentUser,username:e.target.value})} />
    <label>Email</label>
    <input id="email" type="email" value={currentUser?.email || "" } onChange={(e)=>setCurrentUser({...currentUser,email:e.target.value})} />
    <label >Password</label>
    <input id="password" type="password" value={currentUser?.password || "" } onChange={(e)=>setCurrentUser({...currentUser,password:e.target.value})} />
    <button>Signup</button>
    </form>
    </div>
    </div>
  )
}
