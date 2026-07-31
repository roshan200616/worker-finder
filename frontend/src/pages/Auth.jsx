import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { Mail, Lock, User, ArrowRight, Phone, MapPin, Briefcase } from 'lucide-react';

const Auth = () => {
  const apiBase =  'http://localhost:3000';
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("");
  const [stateValue, setStateValue] = useState("");
  const [pin, setPin] = useState("");
  const [work, setWork] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [accountType, setAccountType] = useState('worker');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const tableName = accountType === 'worker' ? 'workers' : 'house_owners';

  const clearMessages = () => {
    setError("");
    setMessage("");
  };

  const handleLogin = async () => {
    clearMessages();
    setLoading(true);
    try {
      const response = await fetch(`${apiBase}/api/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          tableName,
        }),
      });

      const text = await response.text();
      if (!response.ok) {
        throw new Error(text || 'Sign in failed');
      }

      localStorage.setItem('token', text);
      setMessage('Signed in successfully');
    } catch (err) {
      console.log(err.message)
      setError(err.message|| 'Sign in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    clearMessages();

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const endpoint = `${apiBase}/api/${accountType === 'worker' ? 'workers' : 'houseowners'}/`;
      const payload = {
        name,
        mobileNo,
        email,
        password,
        area,
        city,
        state: stateValue,
        pin,
        ...(accountType === 'worker' ? { work } : {}),
      };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const text = await response.text();
      if (!response.ok) {
        throw new Error(text || 'Sign up failed');
      }

      setMessage(`${accountType === 'worker' ? 'Worker' : 'House Owner'} account created successfully`);
      setIsLogin(true);
    } catch (err) {
      setError(err.message || 'Sign up failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLogin) {
      await handleLogin();
    } else {
      await handleSignup();
    }
  };

  return (
    <div className="home-container" style={{ justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '2rem 0' }}>
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>
      
      <div className="container" style={{ display: 'flex', justifyContent: 'center', zIndex: 10, width: '100%' }}>
        <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <Link to="/">
              <Logo />
            </Link>
          </div>
          
          <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '1.75rem' }}>
            {isLogin ? 'Welcome Back' : 'Create an Account'}
          </h2>
          <p className="text-muted" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            {isLogin ? 'Enter your credentials to access your account' : 'Join HireHand and find the perfect hands for your job'}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <button 
              type="button"
              onClick={() => setAccountType('worker')}
              style={{
                flex: 1,
                padding: '0.75rem',
                borderRadius: '8px',
                border: accountType === 'worker' ? '2px solid var(--accent-primary)' : '1px solid var(--glass-border)',
                background: accountType === 'worker' ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                color: 'white',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Worker
            </button>
            <button 
              type="button"
              onClick={() => setAccountType('houseOwner')}
              style={{
                flex: 1,
                padding: '0.75rem',
                borderRadius: '8px',
                border: accountType === 'houseOwner' ? '2px solid var(--accent-primary)' : '1px solid var(--glass-border)',
                background: accountType === 'houseOwner' ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                color: 'white',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              House Owner
            </button>
          </div>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ paddingLeft: '2.5rem' }}
                  />
                </div>
                
                <div style={{ position: 'relative' }}>
                  <Phone size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    value={mobileNo}
                    onChange={(e) => setMobileNo(e.target.value)}
                    style={{ paddingLeft: '2.5rem' }}
                  />
                </div>
              </>
            )}
            
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>

            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>
            

            {!isLogin && (
              <>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    style={{ paddingLeft: '2.5rem' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ position: 'relative' }}>
                    <MapPin size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      placeholder="Area"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      style={{ paddingLeft: '2.5rem' }}
                    />
                  </div>
                  <div style={{ position: 'relative' }}>
                    <MapPin size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      placeholder="City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      style={{ paddingLeft: '2.5rem' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ position: 'relative' }}>
                    <MapPin size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      placeholder="State"
                      value={stateValue}
                      onChange={(e) => setStateValue(e.target.value)}
                      style={{ paddingLeft: '2.5rem' }}
                    />
                  </div>
                  <div style={{ position: 'relative' }}>
                    <MapPin size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      placeholder="PIN Code"
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      style={{ paddingLeft: '2.5rem' }}
                    />
                  </div>
                </div>

                {accountType === 'worker' && (
                  <div style={{ position: 'relative' }}>
                    <Briefcase size={18} style={{ position: 'absolute', top: '14px', left: '14px', color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      placeholder="Work (e.g. Plumber, Electrician)"
                      value={work}
                      onChange={(e) => setWork(e.target.value)}
                      style={{ paddingLeft: '2.5rem' }}
                    />
                  </div>
                )}
              </>
            )}

            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', padding: '0.75rem' }} disabled={loading}>
              {loading ? 'Processing...' : isLogin ? `Sign In as ${accountType === 'worker' ? 'Worker' : 'House Owner'}` : 'Sign Up'}
              <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </button>

            {(message || error) && (
              <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
                {message && <p style={{ color: '#8fbc8f' }}>{message}</p>}
                {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}
              </div>
            )}
          </form>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <p className="text-muted">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => {
                  setIsLogin(!isLogin);
                  clearMessages();
                }} 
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
