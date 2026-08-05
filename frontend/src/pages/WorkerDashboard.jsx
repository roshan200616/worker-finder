import React from 'react';

import { Link } from 'react-router-dom';
import { Briefcase, CalendarDays, CheckCircle2, Sparkles, ArrowRight, Clock3 } from 'lucide-react';
import './Dashboard.css';
import { useEffect } from 'react';
const WorkerDashboard = () => {
  const [data, setData] = React.useState("");
  useEffect(() => {

    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(
          `http://localhost:3000/api/workers/me`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}
                  `}

        });

        const userData = await response.json();
        setData(userData)
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();

  }, []); 
  return (
    <div className="dashboard-page">
      <div className="dashboard-shell">
        <div className="dashboard-topbar">
          <div>
            <p className="dashboard-pill"><Briefcase size={16} /> Worker Dashboard</p>
            <h1 className="dashboard-title">Hi {data.worker_name}, your day is ready</h1>
            <p className="dashboard-subtitle">See your jobs, new requests, and simple next steps in one place.</p>
          </div>
          <Link to="/" className="btn btn-outline">Back home</Link>
        </div>

        <div className="dashboard-grid">
          <section className="dashboard-card">
            <div className="dashboard-card-header">
              <p className="dashboard-card-title">Today’s jobs</p>
              <span className="status-tag"><CheckCircle2 size={14} /> 2 booked</span>
            </div>
            <div className="simple-list">
              <div className="simple-item">
                <div>
                  <div className="simple-label">AC repair</div>
                  <div className="simple-muted">Banashankari • 2:30 PM</div>
                </div>
                <button className="small-btn">Open</button>
              </div>
              <div className="simple-item">
                <div>
                  <div className="simple-label">Water pipe fix</div>
                  <div className="simple-muted">Jayanagar • 5:00 PM</div>
                </div>
                <button className="small-btn">View</button>
              </div>
            </div>
          </section>

          <section className="dashboard-card">
            <div className="dashboard-card-header">
              <p className="dashboard-card-title">New requests</p>
              <span className="status-tag status-tag--blue"><Sparkles size={14} /> New</span>
            </div>
            <div className="simple-list">
              <div className="simple-item">
                <div>
                  <div className="simple-label">Fan installation</div>
                  <div className="simple-muted">Indiranagar • 2 hours ago</div>
                </div>
                <button className="small-btn">Accept</button>
              </div>
              <div className="simple-item">
                <div>
                  <div className="simple-label">Water purifier service</div>
                  <div className="simple-muted">Koramangala • 4 hours ago</div>
                </div>
                <button className="small-btn">Accept</button>
              </div>
            </div>
          </section>

          <section className="dashboard-card dashboard-card--full">
            <div className="dashboard-card-header">
              <p className="dashboard-card-title">Simple help</p>
              <span className="status-tag status-tag--orange"><Clock3 size={14} /> Easy plan</span>
            </div>
            <div className="metric-row">
              <div className="metric-box">
                <div className="metric-label">This week</div>
                <div className="metric-value">₹12,400</div>
              </div>
              <div className="metric-box">
                <div className="metric-label">Availability</div>
                <div className="metric-value">4 slots left</div>
              </div>
            </div>
            <button className="btn btn-primary mt-4" style={{ width: '100%' }}>
              Update your schedule <ArrowRight size={16} />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default WorkerDashboard;
