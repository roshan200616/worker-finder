import React, { useEffect, useState } from 'react';
import { AlertTriangle, Save, Trash2, UserRound } from 'lucide-react';
import WorkerLayout from './WorkerLayout';
import { asList, getWorkerId, workerApi } from '../api/workerApi';

const fields = [['worker_name', 'Name'], ['mobileNo', 'Mobile number'], ['email', 'Email'], ['area', 'Area'], ['city', 'City'], ['state', 'State'], ['pin', 'PIN code'], ['work', 'Work']];
const WorkerProfile = () => {
  
  const [profile, setProfile] = useState({}); const [message, setMessage] = useState(''); const [error, setError] = useState(''); const id = getWorkerId();
  useEffect(() => { workerApi.getProfile().then((data) => setProfile(asList(data)[0] || {})).catch((err) => setError(err.message)); }, []);
  const updateField = (field, value) => setProfile((current) => ({ ...current, [field]: value }));
  const save = async (event) => { event.preventDefault(); setError(''); setMessage(''); try { await workerApi.update(id, { name: profile.worker_name, mobileNo: profile.mobileNo, email: profile.email, area: profile.area, city: profile.city, state: profile.state, pin: profile.pin, work: profile.work }); setMessage('Profile updated successfully.'); } catch (err) { setError(err.message); } };
console.log(profile);
  const disable = async () => { if (!window.confirm('Hide this worker profile from new searches?')) return; try { await workerApi.softDelete(id); setMessage('Your profile has been hidden.'); } catch (err) { setError(err.message); } };
  const remove = async () => { if (!window.confirm('Permanently delete your worker account?')) return; try { await workerApi.remove(id); localStorage.removeItem('token'); window.location.href = '/'; } catch (err) { setError(err.message); } };
  return <WorkerLayout><header className="worker-header compact"><div><p className="eyebrow"><UserRound size={15} /> Account</p><h1>My profile</h1><p className="worker-lede">Keep your details current so owners know who they are booking.</p></div></header>{message && <div className="worker-alert success">{message}</div>}{error && <div className="worker-alert error">{error}</div>}<form className="worker-panel profile-form" onSubmit={save}><div className="panel-heading"><h2>Personal details</h2></div><div className="profile-fields">{fields.map(([field, label]) => <label key={field}>{label}<input value={profile[field] || ''} onChange={(event) => updateField(field, event.target.value)} required /></label>)}</div><button className="btn btn-primary" type="submit"><Save size={16} /> Save changes</button></form><section className="worker-panel danger-panel"><div><h2>Profile visibility</h2><p>Hide your profile from active listings, or permanently remove the account.</p></div><div className="danger-actions"><button type="button" className="btn btn-outline" onClick={disable}><AlertTriangle size={16} /> Hide profile</button><button type="button" className="btn btn-danger" onClick={remove}><Trash2 size={16} /> Delete account</button></div></section></WorkerLayout>;
};
export default WorkerProfile;