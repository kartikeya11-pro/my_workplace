import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import { Plus, Image as ImageIcon, MessageCircle } from 'lucide-react';
import AddDailyLog from './AddDailyLog';

const DailyFeed = ({ projectId }) => {
  const { dbUser } = useAuth();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddLog, setShowAddLog] = useState(false);

  const fetchLogs = async () => {
    try {
      const response = await axios.get(`/api/logs/project/${projectId}`);
      setLogs(response.data.logs);
    } catch (error) {
      console.error('Error fetching logs', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [projectId]);

  if (loading) return <div className="text-center p-10 animate-pulse">Loading Feed...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
         <h2 className="text-xl font-bold text-brand-blue-900">Project Daily Feed</h2>
         {dbUser?.role === 'engineer' && (
           <Button variant="primary" className="flex items-center gap-2" onClick={() => setShowAddLog(true)}>
             <Plus size={18} />
             Add Daily Update
           </Button>
         )}
      </div>

      {showAddLog && (
        <AddDailyLog 
          projectId={projectId} 
          onClose={() => setShowAddLog(false)} 
          onSuccess={() => {
            setShowAddLog(false);
            fetchLogs();
          }} 
        />
      )}

      <div className="space-y-8">
        {logs.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
             <p className="text-gray-400">No updates posted yet.</p>
          </div>
        ) : (
          logs.map(log => (
            <div key={log._id} className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
               <div className="p-4 bg-brand-blue-50/50 flex justify-between items-center border-b border-gray-100">
                  <div className="flex items-center gap-2">
                     <span className="font-bold text-brand-blue-900">{new Date(log.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 bg-brand-orange-100 text-brand-orange-700 rounded uppercase tracking-wider">{log.weather}</span>
               </div>
               
               <div className="p-6">
                  <p className="text-gray-800 whitespace-pre-line mb-6 font-medium leading-relaxed">{log.workDone}</p>
                  
                  {log.imageUrls && log.imageUrls.length > 0 && (
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                       {log.imageUrls.map((url, i) => (
                         <img key={i} src={url} alt="Update" className="w-full h-48 object-cover rounded-lg shadow-sm hover:opacity-90 cursor-pointer transition-opacity" />
                       ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-gray-100">
                     <div className="bg-gray-50 p-4 rounded-lg flex items-center justify-between">
                        <span className="text-sm text-gray-500 font-bold uppercase tracking-tight">Workforce</span>
                        <div className="text-right">
                           {log.workers.map((w, idx) => (
                             <div key={idx} className="text-sm font-bold text-brand-blue-900">{w.count} × {w.role}</div>
                           ))}
                        </div>
                     </div>
                     <div className="bg-gray-50 p-4 rounded-lg flex items-center justify-between">
                        <span className="text-sm text-gray-500 font-bold uppercase tracking-tight">Total Labor Cost</span>
                        <span className="text-lg font-bold text-brand-orange-600">
                          ${log.workers.reduce((sum, w) => sum + (w.count * w.dailyWage), 0).toLocaleString()}
                        </span>
                     </div>
                  </div>
               </div>

               {/* Comments section placeholder */}
               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center gap-4 cursor-pointer hover:bg-gray-100 transition-colors">
                  <MessageCircle size={18} className="text-gray-400" />
                  <span className="text-sm font-semibold text-gray-500">{log.comments?.length || 0} Comments</span>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DailyFeed;
