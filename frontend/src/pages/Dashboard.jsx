import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Button from '../components/common/Button';
import { Search, Plus, TrendingUp, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

const Dashboard = () => {
  const { dbUser, currentUser } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setError('');
        if (!currentUser) return; 
        const response = await axios.get('/api/projects');
        if (response.data && response.data.projects) {
           setProjects(response.data.projects);
        } else {
           setProjects([]);
        }
      } catch (error) {
        console.error("Failed to fetch projects", error);
        setError('Failed to load projects. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [currentUser]);

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: projects.length,
    active: projects.filter(p => p.status === 'active').length,
    completed: projects.filter(p => p.status === 'completed').length,
    totalBudget: projects.reduce((sum, p) => sum + (p.budget || 0), 0)
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-corp-accent-blue mb-4 mx-auto" />
          <p className="text-gray-600 dark:text-gray-400">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 w-full">
      {/* Header Section */}
      <div className="mb-10 animate-slide-up">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-primary">Dashboard</h1>
            <p className="text-secondary mt-2">Welcome back, <span className="font-semibold">{dbUser?.name}</span>. Here's your project overview.</p>
          </div>
          {dbUser?.role === 'engineer' && (
            <Button 
              variant="primary"
              onClick={() => navigate('/projects/new')}
              className="gap-2"
            >
              <Plus size={20} />
              New Project
            </Button>
          )}
        </div>

        {/* Error Alert */}
        {error && (
          <div className="bg-error/10 text-error border border-error/20 p-4 rounded-lg flex items-center gap-3 mb-6 animate-slide-up">
            <AlertCircle size={20} className="flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card dark:card-dark">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-secondary text-sm font-medium">Total Projects</p>
                <p className="text-3xl font-bold text-primary mt-2">{stats.total}</p>
              </div>
              <TrendingUp className="text-corp-accent-blue" size={24} />
            </div>
          </div>
          <div className="card dark:card-dark">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-secondary text-sm font-medium">Active</p>
                <p className="text-3xl font-bold text-primary mt-2">{stats.active}</p>
              </div>
              <div className="p-2 bg-success/10 rounded-lg">
                <CheckCircle2 className="text-success" size={24} />
              </div>
            </div>
          </div>
          <div className="card dark:card-dark">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-secondary text-sm font-medium">Completed</p>
                <p className="text-3xl font-bold text-primary mt-2">{stats.completed}</p>
              </div>
              <div className="p-2 bg-success/10 rounded-lg">
                <CheckCircle2 className="text-success" size={24} />
              </div>
            </div>
          </div>
          <div className="card dark:card-dark">
            <div>
              <p className="text-secondary text-sm font-medium">Total Budget</p>
              <p className="text-3xl font-bold text-primary mt-2">${(stats.totalBudget / 1000).toFixed(1)}K</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="mb-8 animate-slide-up">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" size={20} />
          <input 
            type="text" 
            placeholder="Search by project name or location..." 
            className="input-field dark:input-field-dark pl-12 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.length === 0 ? (
          <div className="col-span-full card dark:card-dark text-center py-16 animate-fade-scale">
            <div className="text-secondary mb-4 flex justify-center">
              <svg className="w-16 h-16 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-primary">No Projects Found</h3>
            <p className="text-secondary mt-2">{searchTerm ? 'No projects match your search.' : "You don't have any projects yet."}</p>
            {dbUser?.role === 'engineer' && !searchTerm && (
              <Button 
                variant="primary"
                onClick={() => navigate('/projects/new')}
                className="mt-6 gap-2"
              >
                <Plus size={18} />
                Create First Project
              </Button>
            )}
          </div>
        ) : (
          filteredProjects.map((project, idx) => (
            <div 
              key={project._id} 
              className="card dark:card-dark hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group animate-slide-up"
              style={{ animationDelay: `${idx * 50}ms` }}
              onClick={() => navigate(`/projects/${project._id}`)}
            >
              {/* Status Bar */}
              <div className={`h-1.5 -mx-6 -mt-6 mb-4 rounded-t-xl ${
                project.status === 'active' ? 'bg-success' : 
                project.status === 'completed' ? 'bg-info' : 'bg-warning'
              }`}></div>

              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-primary group-hover:text-corp-accent-blue transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-secondary mt-1">{project.location}</p>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ml-2 ${
                  project.status === 'active' ? 'bg-green-100 text-green-800' :
                  project.status === 'completed' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {project.status}
                </span>
              </div>

              {project.description && (
                <p className="text-sm text-secondary line-clamp-2 mb-4">{project.description}</p>
              )}

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-secondary">Progress</span>
                  <span className="text-xs font-bold text-primary">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-dark-border rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-corp-accent-blue to-corp-accent-teal h-full rounded-full transition-all"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center text-xs font-medium text-secondary pt-4 border-t border-gray-200 dark:border-dark-border">
                <span>Budget: ${project.budget.toLocaleString()}</span>
                <span>{new Date(project.startDate).toLocaleDateString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
