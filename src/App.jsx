import MainPage from "./Components/MainPage";
import "./App.css";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import UserContext from "./Components/UserContext";
import Dashboard from "./Components/Dashboard";
import Addjob from "./Components/Addjob";
import Viewjob from "./Components/Viewjob";
import Profile from "./Components/Profile";
import Navbar from "./Components/Navbar";

function App() {

  // ✅ Initialize from localStorage (best practice)
  let [currentUser, setCurrentUser] = useState({});
  let [jobData, setJobData] = useState(() => {
    const savedJobData = localStorage.getItem(`${currentUser}jobData`);
    return savedJobData ? JSON.parse(savedJobData) : {
      title: "",
      company: "",
      location: "",
      salary: "",
      status: "Applied",
    };
  }
)

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, jobData, setJobData }}>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />}>
  <Route index element={<Viewjob />} />   {/* Default Page */}
  <Route path="add" element={<Addjob />} />
  <Route path="view" element={<Viewjob />} />
  <Route path="profile" element={<Profile />} />
</Route>
</Routes>
    </UserContext.Provider>
  );
}

export default App;