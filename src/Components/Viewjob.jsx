import React, { useState } from 'react';

export default function Viewjob() {

  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

  let [jobs, setJobs] = useState(() => {
    if (!currentUser) return [];
    return (
      JSON.parse(localStorage.getItem(`${currentUser.name}jobData`)) || []
    );
  });

  function handleDeleteJob(index) {
    const updatedJobs = [...jobs];
    updatedJobs.splice(index, 1);

    localStorage.setItem(
      `${currentUser.name}jobData`,
      JSON.stringify(updatedJobs)
    );

    setJobs(updatedJobs);
  }

  return (
    <div className="viewjob">
      <h2>Your Job Applications</h2>

      {jobs.length > 0 ? (
        <div className="job-card">
          {jobs.map((job, index) => (
            <div key={index} className="job-item">
              <label>Job Title:</label>
              <input value={job.title} disabled />

              <label>Company:</label>
              <input value={job.company} disabled />

              <label>Location:</label>
              <input value={job.location} disabled />

              <label>Salary:</label>
              <input value={job.salary} disabled />

              <label>Status:</label>
              <input value={job.status} disabled />

              <label>Description:</label>
              <textarea value={job.description} disabled />

              <button onClick={() => handleDeleteJob(index)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>No job applications found.</p>
      )}
    </div>
  );
}