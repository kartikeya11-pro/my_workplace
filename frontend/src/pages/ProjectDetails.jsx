import React, { useEffect, useState } from 'react';
import { useParams, NavLink, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import BudgetChart from '../components/charts/BudgetChart';
import DailyFeed from './ProjectDetails/DailyFeed';
import Materials from './ProjectDetails/Materials';
import Tasks from './ProjectDetails/Tasks';
import Payments from './ProjectDetails/Payments';
import Documents from './ProjectDetails/Documents';
import { LayoutDashboard, Rss, HardHat, Pickaxe, History, Activity, AlertCircle, FolderOpen } from 'lucide-react';

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await axios.get(`/api/projects/${id}`);
        setProject(response.data.project);
      } catch (error) {
        console.error("Failed to fetch project details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) {
     return <div className="p-8 text-center text-brand-blue-500 font-semibold animate-pulse">Loading Project Details...</div>;
  }

  if (!project) return <div className="p-8 text-red-500">Project Not Found.</div>;

  return (
    <div className="p-8">
      {/* Header Profile */}
      <div className="bg-white rounded-t-xl shadow-md p-8 border-b-4 border-brand-orange-500 flex flex-col md:flex-row justify-between items-start md:items-center">
         <div>
             <h1 className="text-3xl font-bold text-brand-blue-900">{project.name}</h1>
             <p className="text-gray-500 mt-2">{project.location}</p>
         </div>
         <div className="mt-4 md:mt-0 text-right">
             <p className="text-sm text-brand-blue-500 font-semibold">STATUS</p>
             <span className={`inline-block mt-1 px-4 py-1 rounded-full text-sm font-bold ${project.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-800'}`}>
                 {project.status.toUpperCase()}
             </span>
         </div>
      </div>

      {/* Tabs Layout */}
      <div className="flex bg-white shadow-sm border-b border-gray-200 mb-6 px-4 overflow-x-auto">
         <NavLink to="" end className={({ isActive }) => `px-6 py-4 font-semibold text-sm transition-colors flex items-center gap-2 whitespace-nowrap ${isActive ? 'text-brand-orange-500 border-b-2 border-brand-orange-500' : 'text-gray-500 hover:text-brand-blue-900'}`}>
            <LayoutDashboard size={18} /> Overview
         </NavLink>
         <NavLink to="feed" className={({ isActive }) => `px-6 py-4 font-semibold text-sm transition-colors flex items-center gap-2 whitespace-nowrap ${isActive ? 'text-brand-orange-500 border-b-2 border-brand-orange-500' : 'text-gray-500 hover:text-brand-blue-900'}`}>
            <Rss size={18} /> Daily Feed
         </NavLink>
         <NavLink to="materials" className={({ isActive }) => `px-6 py-4 font-semibold text-sm transition-colors flex items-center gap-2 whitespace-nowrap ${isActive ? 'text-brand-orange-500 border-b-2 border-brand-orange-500' : 'text-gray-500 hover:text-brand-blue-900'}`}>
            <Pickaxe size={18} /> Materials
         </NavLink>
         <NavLink to="tasks" className={({ isActive }) => `px-6 py-4 font-semibold text-sm transition-colors flex items-center gap-2 whitespace-nowrap ${isActive ? 'text-brand-orange-500 border-b-2 border-brand-orange-500' : 'text-gray-500 hover:text-brand-blue-900'}`}>
            <HardHat size={18} /> Tasks
         </NavLink>
         <NavLink to="payments" className={({ isActive }) => `px-6 py-4 font-semibold text-sm transition-colors flex items-center gap-2 whitespace-nowrap ${isActive ? 'text-brand-orange-500 border-b-2 border-brand-orange-500' : 'text-gray-500 hover:text-brand-blue-900'}`}>
            <History size={18} /> Payments
         </NavLink>
         <NavLink to="documents" className={({ isActive }) => `px-6 py-4 font-semibold text-sm transition-colors flex items-center gap-2 whitespace-nowrap ${isActive ? 'text-brand-orange-500 border-b-2 border-brand-orange-500' : 'text-gray-500 hover:text-brand-blue-900'}`}>
            <FolderOpen size={18} /> Vault
         </NavLink>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 min-h-[500px]">
          <Routes>
             <Route path="/" element={
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                     <div className="lg:col-span-2 space-y-6">
                         <div className="bg-brand-blue-50 p-6 rounded-lg">
                              <h3 className="font-bold text-lg text-brand-blue-900 mb-2">Description</h3>
                              <p className="text-gray-700 leading-relaxed">{project.description}</p>
                          </div>
                          <div className="bg-white border-2 border-brand-blue-50 p-6 rounded-lg flex items-center justify-between">
                              <div>
                                  <h3 className="font-bold text-brand-blue-900 flex items-center gap-2">
                                      <Activity className="text-brand-orange-500" /> Project Health Score
                                  </h3>
                                  <p className="text-sm text-gray-500">Based on budget, timeline, and updates</p>
                              </div>
                              <div className="text-4xl font-black text-brand-orange-500">{project.healthScore || 100}%</div>
                          </div>
                          {project.alerts && project.alerts.length > 0 && (
                            <div className="space-y-3">
                                <h3 className="font-bold text-brand-blue-900 flex items-center gap-2">
                                    <AlertCircle className="text-red-500" /> Active Alerts
                                </h3>
                                <div className="space-y-2">
                                    {project.alerts.map((alert, idx) => (
                                        <div key={idx} className="p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-semibold">
                                            {alert}
                                        </div>
                                    ))}
                                </div>
                            </div>
                          )}
                         <div className="grid grid-cols-2 gap-4">
                             <div className="p-4 border border-gray-200 rounded-lg">
                                 <p className="text-xs text-brand-blue-500 font-bold mb-1 uppercase">Start Date</p>
                                 <p className="text-gray-900 font-medium">{new Date(project.startDate).toLocaleDateString()}</p>
                             </div>
                             <div className="p-4 border border-gray-200 rounded-lg">
                                 <p className="text-xs text-brand-blue-500 font-bold mb-1 uppercase">Target End Date</p>
                                 <p className="text-gray-900 font-medium">{project.endDate ? new Date(project.endDate).toLocaleDateString() : 'TBD'}</p>
                             </div>
                         </div>
                     </div>
                     <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                         <h3 className="font-bold text-lg text-brand-blue-900 mb-6 text-center">Budget Analytics</h3>
                         <BudgetChart budget={project.budget} expenses={(project.materialTotal || 0) + (project.laborTotal || 0)} />
                     </div>
                 </div>
             } />
             <Route path="feed" element={<DailyFeed projectId={project._id} />} />
             <Route path="materials" element={<Materials projectId={project._id} />} />
             <Route path="tasks" element={<Tasks projectId={project._id} />} />
             <Route path="payments" element={<Payments projectId={project._id} projectBudget={project.budget} />} />
          </Routes>
      </div>
    </div>
  );
};

export default ProjectDetails;
