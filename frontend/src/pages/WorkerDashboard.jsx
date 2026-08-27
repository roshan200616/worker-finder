import React, { useEffect, useState } from 'react';
import { ArrowUpRight, BriefcaseBusiness, CheckCircle2, MapPin, Star, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import WorkerLayout from './WorkerLayout';
import { asList, getWorkerId, workerApi } from '../api/workerApi';
import { EmptyState, jobTitle, location } from './WorkerViewUtils';

const WorkerDashboard = () => {
  const [profile, setProfile] = useState({});
  const [jobs, setJobs] = useState([]);
  const [accepted, setAccepted] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [profileResult, jobsResult] = await Promise.all([workerApi.getProfile(), workerApi.getJobs()]);
        setProfile(asList(profileResult)[0] || {});
        setJobs(asList(jobsResult));
        const id = getWorkerId();
        if (id) setAccepted(asList(await workerApi.getAcceptedJobs(id)).slice(0, 3));
      } catch (err) { setError(err.message); }
    };
    load();
  }, []);

  return <WorkerLayout>
    <header className="worker-header">
      <div><p className="eyebrow"><BriefcaseBusiness size={15} /> Worker workspace</p><h1>Good to see you, {profile.worker_name || profile.name || 'worker'}.</h1><p className="worker-lede">Keep requests moving and your profile ready for the next booking.</p></div>
      <Link to="/dashboard/worker/profile" className="worker-avatar"><UserRound size={18} /> Profile</Link>
    </header>
    {error && <div className="worker-alert error">{error}</div>}
    <section className="worker-stat-grid">
      <div className="worker-stat"><span className="stat-icon green"><BriefcaseBusiness size={19} /></span><span><strong>{jobs.length}</strong><small>Open requests</small></span></div>
      <div className="worker-stat"><span className="stat-icon blue"><CheckCircle2 size={19} /></span><span><strong>{accepted.length}</strong><small>Accepted jobs shown</small></span></div>
      <div className="worker-stat"><span className="stat-icon amber"><Star size={19} /></span><span><strong>Build trust</strong><small>Keep reviews visible</small></span></div>
    </section>
    <div className="worker-content-grid">
      <section className="worker-panel"><div className="panel-heading"><div><p className="eyebrow">Latest opportunities</p><h2>Open job requests</h2></div><Link to="/dashboard/worker/jobs" className="text-link">View all <ArrowUpRight size={16} /></Link></div>
        {jobs.length === 0 ? <EmptyState text="No open requests right now." /> : jobs.slice(0, 4).map((job) => <div className="job-row" key={job.id}><div><strong>{jobTitle(job)}</strong><span><MapPin size={14} /> {location(job)}{job.owner_name ? ` · ${job.owner_name}` : ''}</span></div><span className="job-status pending">Pending</span></div>)}
      </section>
      <section className="worker-panel"><div className="panel-heading"><div><p className="eyebrow">Your commitments</p><h2>Accepted jobs</h2></div><Link to="/dashboard/worker/accepted" className="text-link">View all <ArrowUpRight size={16} /></Link></div>
        {accepted.length === 0 ? <EmptyState text="Accepted jobs will appear here." /> : accepted.map((job) => <div className="job-row" key={job.id}><div><strong>{jobTitle(job)}</strong><span><MapPin size={14} /> {location(job)}</span></div><span className="job-status accepted">Accepted</span></div>)}
      </section>
    </div>
  </WorkerLayout>;
};

export default WorkerDashboard;
