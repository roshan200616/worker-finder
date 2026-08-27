import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Phone, MapPin, Briefcase } from 'lucide-react';
import './Auth.css';
import { getErrorMessage } from '../api/workerApi';

const Auth = () => {
  const navigate = useNavigate();
  const apiBase = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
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
  const [isReset, setIsReset] = useState(false);
  const [useOtp, setUseOtp] = useState(false);
  const [otp, setOtp] = useState('');
  const [accountType, setAccountType] = useState('worker');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const tableName = accountType === 'worker' ? 'workers' : 'house_owners';

  const clearMessages = () => {
    setError("");
    setMessage("");
  };

  const requestOtp = async (purpose) => {
    clearMessages();
    setLoading(true);
    try {
      const response = await fetch(`${apiBase}/api/otp/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, purpose }),
      });
      const text = await response.text();
      let data;
      try { data = text ? JSON.parse(text) : null; } catch { data = text; }
      if (!response.ok) throw new Error(getErrorMessage(data, 'Unable to send OTP.'));
      setMessage('OTP sent. Check your email.');
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to send OTP.'));
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    clearMessages();
    setLoading(true);
    try {
      const role = accountType === 'worker' ? 'worker' : 'houseowner';
      let response;
      try {
        response = await fetch(`${apiBase}${useOtp ? '/api/otp/login' : `/api/login/?role=${role}`}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(useOtp ? { email, otp, role } : { email, password }),
        });
      } catch {
        throw new Error('Unable to connect to the server. Please check your connection and try again.');
      }

      const responseText = await response.text();
      let data;
      try { data = responseText ? JSON.parse(responseText) : null; } catch { data = responseText; }
      if (!response.ok) {
        throw new Error(getErrorMessage(data, `Sign in failed (${response.status}).`));
      }
    
      localStorage.setItem('token', data);
      const nextPath = accountType === 'worker' ? '/dashboard/worker' : '/dashboard/house-owner';
      navigate(nextPath, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Sign in failed.'));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    clearMessages();
    setLoading(true);
    try {
      const response = await fetch(`${apiBase}/api/otp/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, password, role: accountType === 'worker' ? 'worker' : 'houseowner' }),
      });
      const text = await response.text();
      let data;
      try { data = text ? JSON.parse(text) : null; } catch { data = text; }
      if (!response.ok) throw new Error(getErrorMessage(data, 'Unable to reset password.'));
      setMessage('Password reset successfully. You can sign in now.');
      setIsReset(false);
      setUseOtp(false);
      setOtp('');
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to reset password.'));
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
        pin      };

      let response;
      try {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch {
        throw new Error('Unable to connect to the server. Please check your connection and try again.');
      }

      const text = await response.text();
      let data;
      try { data = text ? JSON.parse(text) : null; } catch { data = text; }
      if (!response.ok) {
        throw new Error(getErrorMessage(data, `Sign up failed (${response.status}).`));
      }

      setMessage(`${accountType === 'worker' ? 'Worker' : 'House Owner'} account created successfully`);
      const nextPath = accountType === 'worker' ? '/dashboard/worker' : '/dashboard/house-owner';
      navigate(nextPath, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Sign up failed.'));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isReset) {
      await handleReset();
    } else if (isLogin) {
      await handleLogin();
    } else {
      await handleSignup();
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo-link">
            <div className="logo-icon" style={{ background: '#eef2ff', color: '#2563eb' }}>
              <Briefcase size={22} />
            </div>
            <div>
              <h1 className="auth-heading">{isLogin ? 'Welcome back' : 'Create your account'}</h1>
              <p className="auth-subtitle">{isReset ? 'Use an email code to choose a new password.' : isLogin ? 'Sign in and start using HireHand.' : 'Choose worker or house owner to continue.'}</p>
            </div>
          </div>
          <Link to="/" className="btn btn-ghost">Back home</Link>
        </div>

        <div className="auth-switch">
          <button
            type="button"
            className={`auth-toggle ${accountType === 'worker' ? 'active' : ''}`}
            onClick={() => setAccountType('worker')}
          >
            Worker
          </button>
          <button
            type="button"
            className={`auth-toggle ${accountType === 'houseOwner' ? 'active' : ''}`}
            onClick={() => setAccountType('houseOwner')}
          >
            House owner
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isReset && <div className="input-action-row"><div className="input-group"><Mail size={18} /><input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} /></div><button type="button" className="btn btn-outline" onClick={() => requestOtp('reset')} disabled={loading}>Send OTP</button></div>}
          {!isLogin && !isReset && (
            <>
              <div className="input-group">
                <User size={18} />
                <input
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="input-group">
                <Phone size={18} />
                <input
                  type="tel"
                  placeholder="Mobile number"
                  value={mobileNo}
                  onChange={(e) => setMobileNo(e.target.value)}
                />
              </div>
            </>
          )}

          {!isReset && <div className="input-group">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>}

          {!isReset && !useOtp && <div className="input-group">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>}

          {isReset && <><div className="input-action-row"><div className="input-group"><Lock size={18} /><input type="text" inputMode="numeric" placeholder="6-digit OTP" value={otp} onChange={(e) => setOtp(e.target.value)} /></div></div><div className="input-group"><Lock size={18} /><input type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} /></div></>}
          {isLogin && !isReset && useOtp && <div className="input-action-row"><div className="input-group"><Lock size={18} /><input type="text" inputMode="numeric" placeholder="6-digit OTP" value={otp} onChange={(e) => setOtp(e.target.value)} /></div><button type="button" className="btn btn-outline" onClick={() => requestOtp('login')} disabled={loading}>Send OTP</button></div>}

          {!isLogin && !isReset && (
            <>
              <div className="input-group">
                <Lock size={18} />
                <input
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              <div className="input-group">
                <MapPin size={18} />
                <input
                  type="text"
                  placeholder="Area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                />
              </div>
              <div className="input-group">
                <MapPin size={18} />
                <input
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div className="input-group">
                <MapPin size={18} />
                <input
                  type="text"
                  placeholder="State"
                  value={stateValue}
                  onChange={(e) => setStateValue(e.target.value)}
                />
              </div>
              <div className="input-group">
                <MapPin size={18} />
                <input
                  type="text"
                  placeholder="PIN code"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                />
              </div>
              {accountType === 'worker' && (
                <div className="input-group">
                  <Briefcase size={18} />
                  <input
                    type="text"
                    placeholder="Work type (e.g. plumber)"
                    value={work}
                    onChange={(e) => setWork(e.target.value)}
                  />
                </div>
              )}
            </>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Processing...' : isReset ? 'Reset password' : isLogin ? `Sign in as ${accountType === 'worker' ? 'Worker' : 'House owner'}` : 'Create account'}
          </button>

          {(message || error) && (
            <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
              {message && <p style={{ color: '#059669', fontWeight: 600 }}>{message}</p>}
              {error && <p style={{ color: '#dc2626', fontWeight: 600 }}>{error}</p>}
            </div>
          )}
        </form>

        <div className="auth-footer">
          {!isReset && isLogin && <button type="button" className="btn btn-ghost" onClick={() => { setIsReset(true); clearMessages(); }}>Forgot password?</button>}
          {!isReset && isLogin && <button type="button" className="btn btn-ghost" onClick={() => { setUseOtp(!useOtp); setOtp(''); clearMessages(); }}>{useOtp ? 'Use password instead' : 'Sign in with OTP'}</button>}
          {!isReset && <p className="auth-note">{isLogin ? 'New here? Create an account to start.' : 'Already have an account? Sign in now.'}</p>}
          {isReset && <p className="auth-note">Remembered your password?</p>}
          <button type="button" className="btn btn-ghost" onClick={() => { setIsReset(false); setIsLogin(isReset ? true : !isLogin); setUseOtp(false); clearMessages(); }}>
            {isReset ? 'Back to sign in' : isLogin ? 'Create account' : 'Sign in'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
