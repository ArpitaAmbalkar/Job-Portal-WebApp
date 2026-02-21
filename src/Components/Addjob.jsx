import React from 'react'
import { useContext } from 'react';
import UserContext from './UserContext';

export default function Addjob() {
  let {currentUser,jobData,setJobData} = useContext(UserContext);
  let handleAddJob = () => {
  const existingJobs =
    JSON.parse(localStorage.getItem(`${currentUser.name}jobData`)) || [];

  const updatedJobs = [...existingJobs, jobData];

  localStorage.setItem(
    `${currentUser.name}jobData`,
    JSON.stringify(updatedJobs)
  );

  // Clear form
  setJobData({
    title: "",
    company: "",
    location: "",
    salary: "",
    status: "Applied",
    description: ""
  });
};

  return (
    <div className="addjob">
        <form onSubmit={(e) => {e.preventDefault(); handleAddJob();}} className="addjob-card">
          <h2>Add a New Job</h2>
          <label>Job Title:</label>
            <input type="text" placeholder="Job Title" value={jobData.title} onChange={(e) => setJobData({...jobData, title: e.target.value})} required />
            <label>Company:</label>
            <input type="text" placeholder="Company" value={jobData.company} onChange={(e) => setJobData({...jobData, company: e.target.value})} required />
            <label>Location:</label>
            <input type="text" placeholder="Location" value={jobData.location} onChange={(e) => setJobData({...jobData, location: e.target.value})} required />
            <label>Salary:</label>
            <input type="number" placeholder="Salary" value={jobData.salary} onChange={(e) => setJobData({...jobData, salary: e.target.value})} required />
            <label>Job Status:</label>
            <select value={jobData.status} onChange={(e) => setJobData({...jobData, status: e.target.value})}>
                <option value="Applied">Applied</option>
                <option value="In Progress">In Progress</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offered">Offered</option>
                <option value="Rejected">Rejected</option>
            </select>
            <label>Job Description</label>
            <textarea placeholder="Job Description" value={jobData.description} onChange={(e) => setJobData({...jobData, description: e.target.value})} required></textarea>
            <button type="submit">Add Job</button>
            
        </form>
    </div>
  )
}
