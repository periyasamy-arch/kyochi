import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './Login'; 
import Dashboard from './kyochi-dashboard'; 

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Make the Login page the default landing page at the root URL '/' */}
        <Route path="/" element={<AdminLogin />} />
        
        {/* The Dashboard will live at '/dashboard' */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Catch-all: If someone types a random URL, redirect them back to login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;