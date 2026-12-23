import { useState, useEffect } from 'react';
import axios from 'axios';

interface Application {
  id: number;
  status: string;
  companyName: string;
  jobTitle: string;
  appliedAt: string;
}

interface DashboardProps {
}

export default function Dashboard({}: DashboardProps) {
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    screening: 0,
    interview: 0,
    offer: 0,
    rejected: 0,
  });
  const [recentApplications, setRecentApplications] = useState<Application[]>([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('http://localhost:8090/api/applications', {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      const applications = response.data || [];
      const userApplications = Array.isArray(applications) ? applications : [applications];
      
      setRecentApplications(userApplications.slice(0, 5));
      
      const statusCounts = userApplications.reduce((acc: any, app: Application) => {
        acc[app.status] = (acc[app.status] || 0) + 1;
        return acc;
      }, {});
      
      setStats({
        total: userApplications.length,
        applied: statusCounts.Applied || 0,
        screening: statusCounts.Screening || 0,
        interview: statusCounts.Interview || 0,
        offer: statusCounts.Offer || 0,
        rejected: statusCounts.Rejected || 0,
      });
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Applied': return 'bg-blue-100 text-blue-800';
      case 'Screening': return 'bg-yellow-100 text-yellow-800';
      case 'Interview': return 'bg-purple-100 text-purple-800';
      case 'Offer': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate">Total Applications</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.total}</dd>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate">In Interview</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.interview}</dd>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate">Offers</dt>
            <dd className="mt-1 text-3xl font-semibold text-green-600">{stats.offer}</dd>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate">Rejected</dt>
            <dd className="mt-1 text-3xl font-semibold text-red-600">{stats.rejected}</dd>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Applications</h3>
        </div>
        <div className="px-4 py-5 sm:px-6">
          {recentApplications.length === 0 ? (
            <p className="text-gray-500">No applications yet. Start applying for jobs!</p>
          ) : (
            <dl className="sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentApplications.map((app) => (
                <div key={app.id} className="border rounded-lg p-4">
                  <dt className="text-sm font-medium text-gray-900">
                    <span className="font-bold">{app.companyName}</span> - {app.jobTitle}
                  </dt>
                  <dd className="mt-1 text-sm text-gray-500">
                    Status: <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                  </dd>
                  <dd className="mt-1 text-sm text-gray-500">
                    Applied: {new Date(app.appliedAt).toLocaleDateString()}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}
