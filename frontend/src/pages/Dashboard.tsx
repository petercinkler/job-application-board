import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

interface Application {
  id: number;
  status: string;
  companyName: string;
  jobTitle: string;
  appliedAt: string;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    interview: 0,
    offer: 0,
    rejected: 0,
  });
  const [recentApplications, setRecentApplications] = useState<Application[]>([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch('http://localhost:8090/api/applications')
      .then(res => res.json())
      .then(data => {
        const applications = Array.isArray(data) ? data : [data];
        setRecentApplications(applications.slice(0, 5));
        
        const statusCounts = applications.reduce((acc: any, app: Application) => {
          acc[app.status] = (acc[app.status] || 0) + 1;
          return acc;
        }, {});
        
        setStats({
          total: applications.length,
          applied: statusCounts.Applied || 0,
          interview: statusCounts.Interview || 0,
          offer: statusCounts.Offer || 0,
          rejected: statusCounts.Rejected || 0,
        });
      })
      .catch(err => console.error('Error fetching applications:', err));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  const statCards = [
    {
      title: 'Total Applications',
      value: stats.total,
      color: 'bg-blue-500',
    },
    {
      title: 'In Interview',
      value: stats.interview,
      color: 'bg-purple-500',
    },
    {
      title: 'Offers Received',
      value: stats.offer,
      color: 'bg-green-500',
    },
    {
      title: 'Rejected',
      value: stats.rejected,
      color: 'bg-red-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-blue-600 shadow-md">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex space-x-6">
              <Link to="/" className="text-white hover:text-blue-100 font-medium">Dashboard</Link>
              <Link to="/applications" className="text-white hover:text-blue-100 font-medium">Applications</Link>
              <Link to="/interviews" className="text-white hover:text-blue-100 font-medium">Interviews</Link>
              <Link to="/companies" className="text-white hover:text-blue-100 font-medium">Companies</Link>
            </div>
            <button onClick={handleLogout} className="text-white hover:text-blue-100 font-medium">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {statCards.map((card, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{card.title}</p>
                  <p className="text-3xl font-semibold text-gray-900 mt-2">{card.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${card.color} bg-opacity-20`}>
                  <div className={`w-8 h-8 rounded-full ${card.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Applications */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Applications</h3>
          </div>
          <div className="px-4 py-5 sm:px-6">
            {recentApplications.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No applications yet. Start by adding your first job application!</p>
                <Link to="/applications" className="mt-4 inline-block text-blue-600 hover:text-blue-800">
                  Add Application →
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentApplications.map((app) => (
                  <div key={app.id} className="flex justify-between items-center border rounded-lg p-4 hover:bg-gray-50">
                    <div>
                      <p className="font-semibold text-gray-900">{app.companyName}</p>
                      <p className="text-sm text-gray-500">{app.jobTitle}</p>
                      <p className="text-sm text-gray-500 mt-1">Applied: {app.appliedAt?.toLocaleDateString()}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      app.status === 'Applied' ? 'bg-blue-100 text-blue-800' :
                      app.status === 'Screening' ? 'bg-yellow-100 text-yellow-800' :
                      app.status === 'Interview' ? 'bg-purple-100 text-purple-800' :
                      app.status === 'Offer' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
