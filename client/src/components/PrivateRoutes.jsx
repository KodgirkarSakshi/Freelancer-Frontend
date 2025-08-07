import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoutes = () => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  // Fallback to empty string if role is undefined
  const role = user?.role || '';

  if (window.location.pathname.startsWith('/client') && role !== 'client') {
    return <Navigate to="/login" />;
  }

  if (window.location.pathname.startsWith('/freelancer') && role !== 'freelancer') {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
};

export default PrivateRoutes;
