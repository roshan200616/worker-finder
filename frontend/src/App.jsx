import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Auth from './pages/Auth';
import WorkerDashboard from './pages/WorkerDashboard';
import HouseOwnerDashboard from './pages/HouseOwnerDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/dashboard/worker" element={<WorkerDashboard />} />
        <Route path="/dashboard/house-owner" element={<HouseOwnerDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
