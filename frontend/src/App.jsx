import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Auth from './pages/Auth';
import WorkerDashboard from './pages/WorkerDashboard';
import WorkerJobs from './pages/WorkerJobs';
import WorkerAcceptedJobs from './pages/WorkerAcceptedJobs';
import WorkerReviews from './pages/WorkerReviews';
import WorkerProfile from './pages/WorkerProfile';
import HouseOwnerDashboard from './pages/HouseOwnerDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/dashboard/worker" element={<WorkerDashboard />} />
        <Route path="/dashboard/worker/jobs" element={<WorkerJobs />} />
        <Route path="/dashboard/worker/accepted" element={<WorkerAcceptedJobs />} />
        <Route path="/dashboard/worker/reviews" element={<WorkerReviews />} />
        <Route path="/dashboard/worker/profile" element={<WorkerProfile />} />
        <Route path="/dashboard/house-owner" element={<HouseOwnerDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
