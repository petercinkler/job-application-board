import { useState, useEffect } from 'react';
import axios from 'axios';

interface Interview {
  id: number;
  companyName: string;
  jobTitle: string;
  type: string;
  scheduledAt: string;
  interviewer: string;
  location: string;
  status: string;
}

export default function Interviews() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [showForm, setShowForm] = useState(false);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchInterviews();
  }, []);

  const fetchInterviews = async () => {
    try {
      const response = await axios.get('http://localhost:8090/api/interviews', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInterviews(response.data || []);
    } catch (err) {
      console.error('Failed to fetch interviews:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    
    try {
      await axios.post('http://localhost:8090/api/interviews', {
        type: formData.get('type'),
        interviewer: formData.get('interviewer'),
        scheduledAt: formData.get('scheduledAt'),
        location: formData.get('location'),
        status: 'Scheduled',
      }, {
        params: { applicationId: 1 },
      });
      
      fetchInterviews();
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create interview:', err);
    }
  };

  const formatDateTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Interviews</h1>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Schedule Interview
          </button>
        </div>

        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow mb-6">
            <h2 className="text-xl font-bold mb-4">Schedule Interview</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select name="type" className="border rounded-md px-3 py-2">
                  <option value="">Select Type</option>
                  <option value="Phone">Phone</option>
                  <option value="Technical">Technical</option>
                  <option value="On-site">On-site</option>
                  <option value="HR">HR</option>
                  <option value="Final">Final</option>
                </select>
                <input type="text" name="interviewer" placeholder="Interviewer Name" required className="border rounded-md px-3 py-2" />
                <input type="datetime-local" name="scheduledAt" required className="border rounded-md px-3 py-2" />
                <input type="text" name="location" placeholder="Location" className="border rounded-md px-3 py-2" />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded-md">
                  Cancel
                </button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md">
                  Schedule
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Interviewer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {interviews.map((interview) => (
                <tr key={interview.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{interview.companyName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{interview.jobTitle}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className="px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-800">{interview.type}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{interview.interviewer}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDateTime(interview.scheduledAt)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button className="text-blue-600 hover:text-blue-900 mr-2">Notes</button>
                    <button className="text-red-600 hover:text-red-900">Cancel</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {interviews.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No interviews scheduled. Click "Schedule Interview" to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}