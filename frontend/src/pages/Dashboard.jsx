
import React from "react";

function Dashboard() {
  return (
    <div>
      <h1>Welcome to CareerConnect Dashboard</h1>

      <h2>My Profile</h2>
      <p>Name: Rahul</p>
      <p>Email: rahul@gmail.com</p>

      <hr />

      <h2>My Applications</h2>

      <div>
        <h3>Frontend Developer</h3>
        <p>Company: Tech Solutions</p>
        <p>Status: Application Submitted</p>
      </div>

      <hr />

      <div>
        <h3>Backend Developer</h3>
        <p>Company: Code Technologies</p>
        <p>Status: Under Review</p>
      </div>

    </div>
  );
}

export default Dashboard;
