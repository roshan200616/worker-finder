import React from 'react';
import { ShieldCheck, Zap, Handshake } from 'lucide-react';

const Features = () => {
  return (
    <section className="features-section">
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <ShieldCheck size={24} />
          </div>
          <h3 className="feature-title">Verified Professionals</h3>
          <p className="feature-desc">
            Every worker on our platform undergoes a strict vetting process to ensure top-notch quality and reliability.
          </p>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Zap size={24} />
          </div>
          <h3 className="feature-title">Instant Booking</h3>
          <p className="feature-desc">
            No more waiting. Find available workers in your area and book them instantly for your urgent tasks.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Handshake size={24} />
          </div>
          <h3 className="feature-title">Secure Payments</h3>
          <p className="feature-desc">
            Your money is held safely until the job is completed to your satisfaction. Transparent pricing, no hidden fees.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
