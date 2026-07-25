import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Background glow effects */}
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>

      <div className="container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Hero />
        <Features />
      </div>
    </div>
  );
};

export default Home;
