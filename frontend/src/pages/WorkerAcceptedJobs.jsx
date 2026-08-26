import React, { useEffect, useState } from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import WorkerLayout from './WorkerLayout';
import { asList, getWorkerId, workerApi } from '../api/workerApi';
import { EmptyState, jobTitle, location } from './WorkerViewUtils';

const WorkerAcceptedJobs = () => {
  const [jobs, setJobs] = useState([]); const [error, setError] = useState('');
  useEffect(() => { const id = getWorkerId(); if (id) workerApi.getAcceptedJobs(id).then((data) => setJobs(asList(data))).catch((err) => setError(err.message)); else setError('Your session does not contain a worker id. Please sign in again.'); }, []);
  return <WorkerLayout><header className="worker-header compact"><div><p className="eyebrow">Your commitments</p><h1>Accepted jobs</h1><p className="worker-lede">The jobs you have agreed to complete.</p></div></header>{error && <div className="worker-alert error">{error}</div>}<section className="worker-panel page-panel">{jobs.length === 0 ? <EmptyState text="No accepted jobs found yet." /> : jobs.map((job) => <article className="job-card" key={job.id}><div><span className="job-status accepted">Accepted</span><h3>{jobTitle(job)}</h3><p className="job-owner">{job.owner_name || 'House owner'}</p><p className="job-detail"><MapPin size={15} /> {location(job)}{job.street ? ` · ${job.street}` : ''}</p>{job.scheduledTime && <p className="job-detail"><CalendarDays size={15} /> {new Date(job.scheduledTime).toLocaleString()}</p>}</div></article>)}</section></WorkerLayout>;
};
export default WorkerAcceptedJobs;