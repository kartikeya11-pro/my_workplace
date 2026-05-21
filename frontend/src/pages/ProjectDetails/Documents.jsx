import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { FileText, Plus, Download, Trash2, FolderOpen } from 'lucide-react';

const Documents = ({ projectId }) => {
  const { dbUser } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: '', type: 'Other', url: '' });
  const [uploading, setUploading] = useState(false);

  const fetchData = async () => {
    try {
      const response = await axios.get(`/api/documents/project/${projectId}`);
      setDocuments(response.data.documents);
    } catch (error) {
      console.error('Error fetching documents', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [projectId]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file); // Reuse the image upload endpoint
      const response = await axios.post('/api/upload/image', formData);
      if (response.data.success) {
        setForm({ ...form, url: response.data.url });
      }
    } catch (error) {
       console.error('File upload failed', error);
    } finally {
       setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/documents', { ...form, projectId });
      setShowAdd(false);
      setForm({ title: '', type: 'Other', url: '' });
      fetchData();
    } catch (error) {
      console.error('Error adding document', error);
    }
  };

  if (loading) return <div className="p-10 text-center text-gray-400 font-bold tracking-widest uppercase">Syncing Documents...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
         <h3 className="text-2xl font-black text-brand-blue-900 flex items-center gap-3">
            <FolderOpen className="text-brand-orange-500" /> Document Vault
         </h3>
         {dbUser?.role === 'engineer' && (
            <Button variant="primary" className="flex items-center gap-2" onClick={() => setShowAdd(!showAdd)}>
               <Plus size={18} /> Add Document
            </Button>
         )}
      </div>

      {showAdd && (
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-brand-blue-50 animate-in slide-in-from-top-4 duration-300">
           <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <Input label="Document Title" placeholder="Site Plan, Agreement..." value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
              <div>
                 <label className="block text-sm font-bold text-brand-blue-900 mb-2">Type</label>
                 <select className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                    <option value="Map">Site Map</option>
                    <option value="Agreement">Agreement / Contract</option>
                    <option value="Receipt">Bill / Receipt</option>
                    <option value="Permit">LPA / Permit</option>
                    <option value="Other">Other</option>
                 </select>
              </div>
              <div className="md:col-span-2">
                 <label className="block text-sm font-bold text-brand-blue-900 mb-2">Upload File</label>
                 <input type="file" onChange={handleFileUpload} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-orange-50 file:text-brand-orange-700 hover:file:bg-brand-orange-100" />
                 {uploading && <p className="text-xs text-brand-orange-500 mt-2 font-bold animate-pulse">Uploading to vault...</p>}
                 {form.url && <p className="text-xs text-green-600 mt-2 font-bold">✓ File attached</p>}
              </div>
              <div className="md:col-span-2 flex gap-4 pt-4">
                 <Button type="submit" disabled={!form.url || uploading} className="flex-1">Save to Vault</Button>
                 <Button type="button" variant="secondary" onClick={() => setShowAdd(false)} className="flex-1">Cancel</Button>
              </div>
           </form>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
         {documents.length === 0 ? (
           <div className="col-span-full py-20 text-center bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100 text-gray-300 font-black uppercase tracking-widest">Vault is Empty</div>
         ) : (
           documents.map(doc => (
             <div key={doc._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group relative">
                <div className="w-12 h-12 bg-brand-blue-50 text-brand-blue-900 rounded-xl flex items-center justify-center mb-4">
                   <FileText size={24} />
                </div>
                <h4 className="font-bold text-brand-blue-900 mb-1 truncate" title={doc.title}>{doc.title}</h4>
                <p className="text-[10px] font-black uppercase tracking-tighter text-gray-400 mb-4">{doc.type}</p>
                
                <div className="flex justify-between items-center text-xs text-gray-500 font-medium">
                   <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
                   <a href={doc.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-brand-orange-600 font-bold hover:underline">
                      <Download size={14} /> Open
                   </a>
                </div>
             </div>
           ))
         )}
      </div>
    </div>
  );
};

export default Documents;
