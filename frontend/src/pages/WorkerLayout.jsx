import React from 'react';
import { BriefcaseBusiness, ClipboardList, House, LogOut, Star, UserRound } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import './WorkerPortal.css';

const links = [
  { to: '/dashboard/worker', label: 'Overview', icon: House, end: true },
  { to: '/dashboard/worker/jobs', label: 'Job requests', icon: ClipboardList },
  { to: '/dashboard/worker/accepted', label: 'Accepted jobs', icon: BriefcaseBusiness },
  { to: '/dashboard/worker/reviews', label: 'Reviews', icon: Star },
  { to: '/dashboard/worker/profile', label: 'My profile', icon: UserRound },
];

const WorkerLayout = ({ children }) => {
  const navigate = useNavigate();
  const signOut = () => { localStorage.removeItem('token'); navigate('/auth', { replace: true }); };
  return <div className="worker-portal"><aside className="worker-sidebar"><NavLink to="/dashboard/worker" className="worker-brand"><span className="worker-brand-mark"><BriefcaseBusiness size={20} /></span><span>HireHand<span className="worker-brand-dot">.</span></span></NavLink><p className="worker-nav-label">Workspace</p><nav className="worker-nav">{links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `worker-nav-link${isActive ? ' active' : ''}`}><Icon size={18} /> {label}</NavLink>)}</nav><button type="button" className="worker-signout" onClick={signOut}><LogOut size={17} /> Sign out</button></aside><main className="worker-main">{children}</main></div>;
};
export default WorkerLayout;