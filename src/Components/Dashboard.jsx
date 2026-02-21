import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-content">
        <Outlet  />
      </div>
    </div>
  );
}