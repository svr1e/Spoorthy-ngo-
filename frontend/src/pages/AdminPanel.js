import React, { useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AdminSlides from './admin/AdminSlides';
import AdminProjects from './admin/AdminProjects';
import AdminGallery from './admin/AdminGallery';
import AdminVolunteers from './admin/AdminVolunteers';
import AdminDonors from './admin/AdminDonors';
import AdminReports from './admin/AdminReports';
import AdminMedia from './admin/AdminMedia';
import AdminCommittee from './admin/AdminCommittee';
import AdminSettings from './admin/AdminSettings';

export default function AdminPanel() {
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem('spoorthy_token');
    if (!token) navigate('/admin/login');
  }, [navigate]);

  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="slides" element={<AdminSlides />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="gallery" element={<AdminGallery />} />
        <Route path="volunteers" element={<AdminVolunteers />} />
        <Route path="donors" element={<AdminDonors />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="media" element={<AdminMedia />} />
        <Route path="committee" element={<AdminCommittee />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
}
