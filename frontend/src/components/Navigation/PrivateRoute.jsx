import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = ({ roles }) => {
  // Simulate authentication and role check
  // In a real application, you would check the authentication status and user role from a context or a global state
  // For example, using Redux or React Context API
  // Here, we'll use localStorage for simplicity
  // You should replace this with your actual authentication logic

  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const userRole = localStorage.getItem('userRole');

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (!roles.includes(userRole)) {
    return <Navigate to="/" />;
  }

  return <Outlet />;
};

export default PrivateRoute;