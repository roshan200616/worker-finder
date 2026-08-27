import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Search } from 'lucide-react';

const Hero = () => {
  return (
    <main className="hero-section">
      <div className="hero-badge">
        <Zap size={16} />
        <span>The #1 platform for local talent</span>
      </div>

      <h1 className="hero-title">
        Find the perfect <span className="text-gradient">hands</span> <br />
        for your job.
      </h1>

      <p className="hero-subtitle">
        HireHand connects you with skilled local workers instantly.
        Whether you need a quick fix or a major project done, we've got the right people.
        Reliable, fast, and secure.
      </p>

      <div className="hero-actions">
        <button className="btn btn-primary btn-lg" >
          <Search size={20} className="mr-2" style={{ marginRight: '8px' }} />
          <a href="/auth" style={{ textDecoration: 'none', color: 'inherit' }}>
            Get Started
          </a>
        </button>
      </div>
    </main>
  );
}

export default Hero;
