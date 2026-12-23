import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import Interviews from './pages/Interviews';
import Companies from './pages/Companies';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <div className="container mx-auto px-4">
            <Dashboard />
          </div>
        } />
        <Route path="/applications" element={
          <div className="container mx-auto px-4">
            <Applications />
          </div>
        } />
        <Route path="/interviews" element={
          <div className="container mx-auto px-4">
            <Interviews />
          </div>
        } />
        <Route path="/companies" element={
          <div className="container mx-auto px-4">
            <Companies />
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;
