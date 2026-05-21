import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { Plus, CheckCircle2, Circle, Clock, MoreVertical, Edit3 } from 'lucide-react';

const Tasks = ({ projectId }) => {
  const { dbUser } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddTask, setShowAddTask] = useState(false);
  const [form, setForm] = useState({ name: '', progress: 0, status: 'pending' });

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`/api/tasks/project/${projectId}`);
      setTasks(response.data.tasks);
    } catch (error) {
      console.error('Error fetching tasks', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/tasks', { ...form, projectId });
      setShowAddTask(false);
      setForm({ name: '', progress: 0, status: 'pending' });
      fetchTasks();
    } catch (error) {
      console.error('Error adding task', error);
    }
  };

  const updateTask = async (taskId, status, progress) => {
    try {
      await axios.patch(`/api/tasks/${taskId}`, { status, progress });
      fetchTasks();
    } catch (error) {
      console.error('Error updating task', error);
    }
  };

  if (loading) return <div className="p-10 text-center animate-pulse tracking-widest text-gray-400 uppercase">Loading Tasks...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
         <h3 className="text-2xl font-bold text-brand-blue-900">Project Roadmap</h3>
         {dbUser?.role === 'engineer' && (
           <Button variant="primary" className="flex items-center gap-2" onClick={() => setShowAddTask(!showAddTask)}>
              <Plus size={18} /> New Milestone
           </Button>
         )}
      </div>

      {showAddTask && (
        <div className="bg-brand-blue-50 p-6 rounded-xl border border-brand-blue-100 animate-in fade-in zoom-in duration-200">
           <form onSubmit={handleAddTask} className="flex flex-col md:flex-row gap-6 items-end">
              <div className="flex-1 w-full"><Input label="Task Name" placeholder="Foundation, Roof, etc." value={form.name} onChange={e => setForm({...form, name: e.target.value})} required /></div>
              <div className="w-full md:w-32"><Input label="Progress (%)" type="number" min="0" max="100" value={form.progress} onChange={e => setForm({...form, progress: Number(e.target.value)})} /></div>
              <div className="w-full md:w-40">
                 <label className="block text-sm font-bold text-brand-blue-900 mb-2">Status</label>
                 <select className="w-full px-4 py-3 rounded-lg border border-brand-blue-100 bg-white text-sm" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                 </select>
              </div>
              <div className="flex gap-2">
                 <Button type="submit">Add Task</Button>
                 <Button type="button" variant="secondary" onClick={() => setShowAddTask(false)}>Cancel</Button>
              </div>
           </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {tasks.length === 0 ? (
           <div className="col-span-full py-20 text-center text-gray-400 font-bold tracking-widest uppercase bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100">No Milestones Defined</div>
         ) : (
           tasks.map(task => (
             <div key={task._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 group hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-6">
                   <div className="flex items-center gap-3">
                      {task.status === 'completed' ? <CheckCircle2 className="text-green-500" size={24} /> : task.status === 'in_progress' ? <Clock className="text-brand-orange-500" size={24} /> : <Circle className="text-gray-300" size={24} />}
                      <h4 className="font-bold text-brand-blue-900 text-lg">{task.name}</h4>
                   </div>
                   {dbUser?.role === 'engineer' && (
                     <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => updateTask(task._id, 'completed', 100)} className="p-2 hover:bg-green-50 text-green-600 rounded-lg"><CheckCircle2 size={18} /></button>
                        <button onClick={() => updateTask(task._id, 'in_progress', task.progress)} className="p-2 hover:bg-orange-50 text-brand-orange-600 rounded-lg"><Edit3 size={18} /></button>
                     </div>
                   )}
                </div>
                
                <div className="space-y-2">
                   <div className="flex justify-between text-xs font-black uppercase tracking-widest text-gray-400">
                      <span>Completion</span>
                      <span className="text-brand-blue-900">{task.progress}%</span>
                   </div>
                   <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full transition-all duration-500 ${task.progress === 100 ? 'bg-green-500' : 'bg-brand-orange-500'}`} style={{ width: `${task.progress}%` }}></div>
                   </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-50 flex items-center gap-2">
                   <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${task.status === 'completed' ? 'bg-green-100 text-green-700' : task.status === 'in_progress' ? 'bg-brand-orange-100 text-brand-orange-700' : 'bg-gray-100 text-gray-700'}`}>
                      {task.status?.replace('_', ' ')}
                   </span>
                </div>
             </div>
           ))
         )}
      </div>
    </div>
  );
};

export default Tasks;
