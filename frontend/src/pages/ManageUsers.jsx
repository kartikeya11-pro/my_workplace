import React, { useState } from 'react';
import axios from 'axios';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const ManageUsers = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await axios.post('/api/auth/create-customer', formData);
      if (response.data.success) {
        setMessage({ type: 'success', text: 'Customer created successfully!' });
        setFormData({ name: '', email: '', password: '' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to create customer' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-brand-blue-900 mb-6">Manage Users</h1>
      
      <div className="bg-white rounded-xl shadow-lg border border-brand-blue-50 p-6 max-w-md">
        <h2 className="text-xl font-bold text-brand-blue-900 mb-4">Create New Customer</h2>
        <p className="text-gray-500 mb-6 text-sm">Customers cannot register themselves. Use this form to create a project-specific account.</p>
        
        {message.text && (
          <div className={`p-4 rounded-lg mb-6 text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Name" 
            placeholder="John Doe" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <Input 
            label="Email" 
            type="email" 
            placeholder="john@example.com" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <Input 
            label="Initial Password" 
            type="password" 
            placeholder="••••••••" 
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
          <Button type="submit" className="w-full mt-4" disabled={loading}>
            {loading ? 'Creating...' : 'Create Customer Account'}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ManageUsers;
