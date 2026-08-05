import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowRight, CheckCircle2, Search, PlusCircle } from 'lucide-react';
import './Dashboard.css';
import { useRef } from 'react';
import { useEffect } from 'react';

const HouseOwnerDashboard = () => {  
  useEffect(() => {

    const fetchData = async () => {
        try {

            const id = localStorage.getItem('userId');

            const response = await fetch(
                `http://localhost:3000/api/houseowner/${id}`
            );

            const data = await response.json();

            console.log(data);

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
            <p className="dashboard-pill"><Home size={16} /> House Owner Dashboard</p>
            <h1 className="dashboard-title">Need help at home?</h1>
            <p className="dashboard-subtitle">Book a trusted worker for your home in a few simple steps.</p>
          </div>
          <Link to="/" className="btn btn-outline">Back home</Link>
        </div>

        <div className="dashboard-grid">
          <section className="dashboard-card">
            <div className="dashboard-card-header">
              <p className="dashboard-card-title">Your bookings</p>
              <span className="status-tag"><CheckCircle2 size={14} /> 2 ready</span>
            </div>
            <div className="simple-list">
              <div className="simple-item">
                <div>
                  <div className="simple-label">Electrician</div>
                  <div className="simple-muted">Completed yesterday • 4.8 rating</div>
                </div>
                <button className="small-btn">Review</button>
              </div>
              <div className="simple-item">
                <div>
                  <div className="simple-label">Painter</div>
                  <div className="simple-muted">Booked for tomorrow • 3:00 PM</div>
                </div>
                <button className="small-btn">Manage</button>
              </div>
            </div>
          </section>

          <section className="dashboard-card">
            <div className="dashboard-card-header">
              <p className="dashboard-card-title">Quick actions</p>
              <PlusCircle size={18} color="#2563eb" />
            </div>
            <div className="simple-list">
              <button className="btn btn-primary" style={{ width: '100%' }}>
                Book a service <ArrowRight size={16} />
              </button>
              <button className="btn btn-outline" style={{ width: '100%' }}>
                <Search size={16} /> Find workers
              </button>
            </div>
          </section>

          <section className="dashboard-card dashboard-card--full">
            <div className="dashboard-card-header">
              <p className="dashboard-card-title">Popular services</p>
            </div>
            <div className="metric-row">
              <div className="metric-box">
                <div className="metric-label">Plumbing</div>
                <div className="metric-value">Fast help</div>
              </div>
              <div className="metric-box">
                <div className="metric-label">Cleaning</div>
                <div className="metric-value">Daily slots</div>
              </div>
            </div>
            <div className="metric-row mt-3">
              <div className="metric-box">
                <div className="metric-label">Electrical</div>
                <div className="metric-value">Verified workers</div>
              </div>
              <div className="metric-box">
                <div className="metric-label">Painting</div>
                <div className="metric-value">Easy booking</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default HouseOwnerDashboard;
