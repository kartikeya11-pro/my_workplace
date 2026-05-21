import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const NewProject = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    budget: '',
    endDate: '',
    description: '',
    customerId: ''
  });
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    // Fetch customers to populate the dropdown
    const fetchCustomers = async () => {
       try {
         // This assumes we have an endpoint to list users or customers
         const response = await axios.get('/api/auth/customers');
         if (response.data.success) {
           setCustomers(response.data.users);
         }
       } catch (error) {
         console.error('Failed to fetch customers', error);
       }
    };
    fetchCustomers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');

    try {
      const response = await axios.post('/api/projects', {
        ...formData,
        budget: Number(formData.budget)
      });
      if (response.data.success) {
        navigate('/');
      }
    } catch (error) {
      setMsg(error.response?.data?.message || 'Error creating project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-brand-blue-900 mb-8">Create New Project</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg border border-brand-blue-50 space-y-6">
        {msg && <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm">{msg}</div>}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            label="Project Name" 
            placeholder="Commercial Building A" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <Input 
            label="Location" 
            placeholder="New York, NY" 
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            label="Budget ($)" 
            type="number"
            placeholder="50000" 
            value={formData.budget}
            onChange={(e) => setFormData({...formData, budget: e.target.value})}
            required
          />
          <Input 
            label="Expected End Date" 
            type="date"
            value={formData.endDate}
            onChange={(e) => setFormData({...formData, endDate: e.target.value})}
            required
          />
        </div>

        <div>
           <label className="block text-sm font-bold text-brand-blue-900 mb-2">Assign Customer</label>
           <select 
             className="w-full px-4 py-3 rounded-lg border border-brand-blue-100 bg-brand-blue-50/30 focus:outline-none focus:ring-2 focus:ring-brand-orange-500 transition-all text-brand-blue-900"
             value={formData.customerId}
             onChange={(e) => setFormData({...formData, customerId: e.target.value})}
           >
             <option value="">Select a customer (Optional)</option>
             {customers.map(c => (
               <option key={c._id} value={c._id}>{c.name} ({c.email})</option>
             ))}
           </select>
        </div>

        <div>
           <label className="block text-sm font-bold text-brand-blue-900 mb-2">Description</label>
           <textarea 
             className="w-full px-4 py-3 rounded-lg border border-brand-blue-100 bg-brand-blue-50/30 focus:outline-none focus:ring-2 focus:ring-brand-orange-500 transition-all text-brand-blue-900"
             placeholder="Brief overview of the project scope..."
             rows="4"
             value={formData.description}
             onChange={(e) => setFormData({...formData, description: e.target.value})}
           ></textarea>
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="button" variant="danger" className="flex-1 bg-transparent text-gray-400 border-gray-300" onClick={() => navigate('/')}>Cancel</Button>
          <Button type="submit" className="flex-1" disabled={loading}>{loading ? 'Creating...' : 'Launch Project'}</Button>
        </div>
      </form>
    </div>
  );
};

export default NewProject;
