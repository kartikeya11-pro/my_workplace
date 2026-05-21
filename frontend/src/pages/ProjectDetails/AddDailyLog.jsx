import React, { useState } from 'react';
import axios from 'axios';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { X, Upload, Plus, Trash2 } from 'lucide-react';

const AddDailyLog = ({ projectId, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    weather: 'Clear',
    workDone: '',
  });
  const [workerRows, setWorkerRows] = useState([{ role: 'Mason', count: 0, dailyWage: 0 }]);
  const [imageUrls, setImageUrls] = useState([]);
  const [uploading, setUploading] = useState(false);

  const addWorkerRow = () => {
    setWorkerRows([...workerRows, { role: '', count: 0, dailyWage: 0 }]);
  };

  const removeWorkerRow = (index) => {
    setWorkerRows(workerRows.filter((_, i) => i !== index));
  };

  const handleWorkerChange = (index, field, value) => {
    const updated = [...workerRows];
    updated[index][field] = value;
    setWorkerRows(updated);
  };

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError('');

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append('image', file);
        const response = await axios.post('/api/upload/image', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        if (response.data.success) {
          setImageUrls(prev => [...prev, response.data.url]);
        }
      }
    } catch (err) {
      setError('Image upload failed. Check backend/Cloudinary config.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/logs', {
        ...formData,
        projectId,
        workers: workerRows.map(w => ({
            role: w.role,
            count: Number(w.count),
            dailyWage: Number(w.dailyWage)
        })),
        imageUrls
      });
      if (response.data.success) {
        onSuccess();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save daily update');
    } finally {
      setLoading(false);
    }
  };

  const totalLaborCost = workerRows.reduce((sum, w) => sum + (Number(w.count) * Number(w.dailyWage)), 0);

  return (
    <div className="fixed inset-0 bg-brand-blue-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
           <h3 className="text-2xl font-bold text-brand-blue-900">Add Daily Update</h3>
           <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-8">
           {error && <div className="p-4 bg-red-50 text-red-700 rounded-lg text-sm">{error}</div>}

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="Update Date" 
                type="date" 
                value={formData.date} 
                onChange={(e) => setFormData({...formData, date: e.target.value})} 
                required 
              />
              <Input 
                label="Weather" 
                placeholder="Clear, Raining, etc." 
                value={formData.weather} 
                onChange={(e) => setFormData({...formData, weather: e.target.value})} 
              />
           </div>

           <div>
              <label className="block text-sm font-bold text-brand-blue-900 mb-2">Work Workforce (Labor Details)</label>
              <div className="space-y-3">
                 {workerRows.map((row, index) => (
                   <div key={index} className="flex gap-3 items-end">
                      <div className="flex-1"><Input placeholder="Role (e.g. Mason)" value={row.role} onChange={(e) => handleWorkerChange(index, 'role', e.target.value)} /></div>
                      <div className="w-24"><Input label="Count" type="number" value={row.count} onChange={(e) => handleWorkerChange(index, 'count', e.target.value)} /></div>
                      <div className="w-24"><Input label="Wage" type="number" value={row.dailyWage} onChange={(e) => handleWorkerChange(index, 'dailyWage', e.target.value)} /></div>
                      {workerRows.length > 1 && (
                        <button type="button" onClick={() => removeWorkerRow(index)} className="p-3 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={20} /></button>
                      )}
                   </div>
                 ))}
                 <button type="button" onClick={addWorkerRow} className="flex items-center gap-2 text-brand-orange-600 font-bold text-sm hover:underline py-2">
                    <Plus size={16} /> Add Role
                 </button>
              </div>
              <div className="mt-4 text-right">
                 <p className="text-sm font-bold text-brand-blue-500 uppercase tracking-wide">Daily Labor Total: <span className="text-brand-orange-600 text-lg">${totalLaborCost.toLocaleString()}</span></p>
              </div>
           </div>

           <div>
              <label className="block text-sm font-bold text-brand-blue-900 mb-2">Work Description</label>
              <textarea 
                 className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-orange-500 bg-gray-50 min-h-[120px]" 
                 placeholder="Describe the work completed today..."
                 value={formData.workDone}
                 onChange={(e) => setFormData({...formData, workDone: e.target.value})}
                 required
              />
           </div>

           <div>
              <label className="block text-sm font-bold text-brand-blue-900 mb-2">Site Photos</label>
              <div className="flex flex-wrap gap-4">
                 {imageUrls.map((url, i) => (
                   <div key={i} className="relative w-24 h-24 group">
                      <img src={url} className="w-full h-full object-cover rounded-lg border border-gray-100" />
                      <button type="button" onClick={() => setImageUrls(imageUrls.filter((_, idx) => idx !== i))} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"><X size={12} /></button>
                   </div>
                 ))}
                 <label className="w-24 h-24 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <Upload size={24} className="text-gray-400" />
                    <span className="text-[10px] font-bold text-gray-500 mt-1">{uploading ? 'Uploading...' : 'Upload'}</span>
                    <input type="file" className="hidden" multiple accept="image/*" onChange={handleImageUpload} disabled={uploading} />
                 </label>
              </div>
           </div>

           <div className="flex gap-4 pt-6 border-t border-gray-100">
              <Button type="button" onClick={onClose} variant="secondary" className="flex-1">Cancel</Button>
              <Button type="submit" className="flex-1" disabled={loading || uploading}>{loading ? 'Saving Update...' : 'Post Daily Update'}</Button>
           </div>
        </form>
      </div>
    </div>
  );
};

export default AddDailyLog;
