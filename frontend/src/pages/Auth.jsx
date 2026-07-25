import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="home-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>
      
      <div className="container" style={{ display: 'flex', justifyContent: 'center', zIndex: 10, width: '100%' }}>
        <div className="glass-panel" style={{ width: '100%', maxWidth: '450px', padding: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <Link to="/">
              <Logo />
            </Link>
          </div>
          
          <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '1.75rem' }}>
            {isLogin ? 'Welcome Back' : 'Create an Account'}
          </h2>
          <p className="text-muted" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            {isLogin ? 'Enter your credentials to access your account' : 'Join HireHand and find the perfect hands for your job'}
          </p>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
                <input type="text" placeholder="Full Name" style={{ paddingLeft: '2.5rem' }} />
              </div>
            )}
            
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
              <input type="email" placeholder="Email Address" style={{ paddingLeft: '2.5rem' }} />
            </div>

            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
              <input type="password" placeholder="Password" style={{ paddingLeft: '2.5rem' }} />
            </div>

            <button type="button" className="btn btn-primary" style={{ marginTop: '1rem', padding: '0.75rem' }}>
              {isLogin ? 'Sign In' : 'Sign Up'}
              <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </button>
          </form>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <p className="text-muted">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => setIsLogin(!isLogin)} 
                style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', cursor: 'pointer', fontWeight: 600, fontSize: '1rem' }}
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
