
import React from "react";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-page">

      <h1 className="dashboard-title">Student Dashboard</h1>

      {/* Stats Cards */}
      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Courses</h3>
          <p>8</p>
        </div>

        <div className="card">
          <h3>Completed</h3>
          <p>5</p>
        </div>

        <div className="card">
          <h3>Average Score</h3>
          <p>78%</p>
        </div>

        <div className="card">
          <h3>Study Streak</h3>
          <p>12 Days</p>
        </div>

      </div>

      {/* Progress Section */}

      <div className="progress-section">

        <h2>Subject Progress</h2>

        <div className="progress-item">
          <span>React</span>
          <div className="progress-bar">
            <div className="progress-fill react"></div>
          </div>
        </div>

        <div className="progress-item">
          <span>DSA</span>
          <div className="progress-bar">
            <div className="progress-fill dsa"></div>
          </div>
        </div>

        <div className="progress-item">
          <span>DBMS</span>
          <div className="progress-bar">
            <div className="progress-fill dbms"></div>
          </div>
        </div>

      </div>

    </div>
  );
}
