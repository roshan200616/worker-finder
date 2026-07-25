import React from 'react';
import logoImg from '../assets/logo.png';

const Logo = ({ size = 'normal', className = '' }) => {
  const iconSize = size === 'large' ? 32 : 24;
  const textSize = size === 'large' ? '2rem' : '1.5rem';

  return (
    <div className={`logo-container ${className}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: textSize, letterSpacing: '-0.5px' }}>
      <div className="logo-icon" style={{ 
        position: 'relative', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        width: size === 'large' ? '56px' : '44px', 
        height: size === 'large' ? '56px' : '44px',
        borderRadius: '50%',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
      }}>
        <img src={logoImg} alt="HireHand Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <span>HireHand</span>
    </div>
  );
};

export default Logo;
