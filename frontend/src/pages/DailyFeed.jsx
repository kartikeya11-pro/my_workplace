import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const DailyFeed = ({ projectId }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { dbUser } = useAuth();

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await axios.get(`/api/logs/project/${projectId}`);
        setLogs(response.data.logs);
      } catch (error) {
        console.error("Failed to fetch logs", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, [projectId]);

  if (loading) return <div className="text-center p-4">Loading Feed...</div>;

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-10">
      <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-brand-blue-900">Project Timeline</h2>
          {dbUser?.role === 'engineer' && (
              <Button>+ Add Update</Button>
          )}
      </div>

      {logs.length === 0 ? (
          <div className="bg-gray-50 border-dashed border-2 border-gray-300 rounded-xl p-10 text-center">
              <p className="text-gray-500">No daily logs added yet.</p>
          </div>
      ) : (
          logs.map(log => (
            <div key={log._id} className="bg-white rounded-xl shadow-lg border border-brand-blue-100 overflow-hidden">
                {/* Visual Image Header */}
                {log.imageUrls && log.imageUrls.length > 0 ? (
                    <div className="h-64 bg-gray-200 w-full overflow-hidden">
                        <img src={log.imageUrls[0]} alt="Construction site update" className="w-full h-full object-cover" />
                    </div>
                ) : (
                    <div className="h-2 bg-brand-orange-400 w-full"></div>
                )}
                
                <div className="p-6">
                    <div className="flex justify-between mb-4">
                        <p className="text-sm font-bold text-brand-blue-500">{new Date(log.date).toDateString()}</p>
                        <p className="text-xs bg-brand-blue-50 text-brand-blue-900 px-3 py-1 rounded-full">{log.weather || 'Sunny'}</p>
                    </div>

                    <h3 className="text-lg font-bold text-gray-800 mb-2">Work Completed</h3>
                    <p className="text-gray-700 leading-relaxed mb-6">
                        {log.workDone}
                    </p>

                    <div className="border-t border-gray-100 pt-4 flex gap-6 text-sm">
                        <div className="flex items-center gap-2">
                             <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                             <span className="font-semibold text-gray-700">{log.workers?.reduce((sum, w) => sum + w.count, 0) || 0} Workers</span>
                        </div>
                        <div className="flex items-center gap-2">
                             <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                             <span className="font-semibold text-gray-700">{log.comments?.length || 0} Comments</span>
                        </div>
                    </div>
                </div>
            </div>
          ))
      )}
    </div>
  );
};

export default DailyFeed;
