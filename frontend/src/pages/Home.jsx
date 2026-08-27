import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Search, ShieldCheck, Handshake } from 'lucide-react';
import Logo from '../components/Logo';
import Img from '../assets/img.png';
import './HomeTemplate.css';

const Home = () => {
  return (
    <main className="home-main">
      <div className="home-shell">
        <header className="site-header">
          <Link to="/" className="logo-container" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Logo />
          </Link>
  
        </header>

        <section className="hero-block">
          <div className="hero-card">
            <span className="hero-badge">Local workers, fast help</span>
            <h1 className="hero-title">Get work done at home with trusted helpers.</h1>
            <p className="hero-text">HireHand makes it easy for regular people to book local workers for plumbing, electrical, cleaning, and more. Simple steps, clear prices, and quick service.</p>
            <div className="hero-actions">
              <Link to="/auth" className="btn btn-primary">Get Started</Link>
              <Link to="/auth" className="btn btn-outline">See Plans</Link>
            </div>
          </div>
          <div className="hero-card" style={{ textAlign: 'center' }}>
            <img src={Img} alt="Work Finder logo" style={{ width: '100%', maxWidth: '450px', borderRadius: '1rem', marginBottom: '1rem' }} />
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Find the right worker quickly, with real reviews and instant booking.</p>
          </div>
        </section>

        <section className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon"><ShieldCheck size={24} /></div>
            <h3 className="feature-title">Safe and verified</h3>
            <p className="feature-text">Every worker is checked so you can hire with confidence.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Zap size={24} /></div>
            <h3 className="feature-title">Fast booking</h3>
            <p className="feature-text">Choose a worker and book the job in minutes.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Handshake size={24} /></div>
            <h3 className="feature-title">Simple support</h3>
            <p className="feature-text">We help you manage jobs, payments, and feedback.</p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Home;
