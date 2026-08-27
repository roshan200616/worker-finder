import React, { useEffect, useState } from 'react';
import { Check, MapPin } from 'lucide-react';
import WorkerLayout from './WorkerLayout';
import { asList, getWorkerId, workerApi } from '../api/workerApi';
import { EmptyState, jobTitle, location } from './WorkerViewUtils';

const WorkerJobs = () => {
  const [jobs, setJobs] = useState([]); const [message, setMessage] = useState(''); const [error, setError] = useState('');
  useEffect(() => { workerApi.getJobs().then((data) => setJobs(asList(data))).catch((err) => setError(err.message)); }, []);
  const accept = async (jobId) => { try { await workerApi.acceptJob(getWorkerId(), jobId); setJobs((current) => current.filter((job) => job.id !== jobId)); setMessage('Job accepted successfully.'); } catch (err) { setError(err.message); } };
  return <WorkerLayout><header className="worker-header compact"><div><p className="eyebrow">Opportunities</p><h1>Job requests</h1><p className="worker-lede">Review the details, then accept the work that fits your schedule.</p></div></header>{message && <div className="worker-alert success">{message}</div>}{error && <div className="worker-alert error">{error}</div>}<section className="worker-panel page-panel"><div className="panel-heading"><h2>{jobs.length} available request{jobs.length === 1 ? '' : 's'}</h2></div>{jobs.length === 0 ? <EmptyState text="There are no pending requests at the moment." /> : jobs.map((job) => <article className="job-card" key={job.id}><div><span className="job-status pending">Pending</span><h3>{jobTitle(job)}</h3><p className="job-owner">Requested by {job.owner_name || 'house owner'}</p><p className="job-detail"><MapPin size={15} /> {location(job)}{job.street ? ` · ${job.street}` : ''}</p>{job.scheduledTime && <p className="job-detail">Scheduled: {new Date(job.scheduledTime).toLocaleString()}</p>}</div><button type="button" className="btn btn-primary" onClick={() => accept(job.id)}><Check size={16} /> Accept job</button></article>)}</section></WorkerLayout>;
};
export default WorkerJobs;