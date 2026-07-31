import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <Logo />
      </Link>
      <div className="nav-links">
        <Link to="/auth" className="btn btn-ghost text-sm">Log In</Link>
        <Link to="/auth" className="btn btn-primary btn-sm">Get Started</Link>
      </div>
    </nav>
  );
};

export default Navbar;
