import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { Plus, Package, ClipboardCheck, DollarSign } from 'lucide-react';

const Materials = ({ projectId }) => {
  const { dbUser } = useAuth();
  const [materials, setMaterials] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddMaterial, setShowAddMaterial] = useState(false);
  const [form, setForm] = useState({ name: '', category: '', quantityOrdered: 0, unit: 'bags', unitPrice: 0, vendorName: '' });

  const fetchData = async () => {
    try {
      const [mRes, iRes] = await Promise.all([
        axios.get(`/api/materials/project/${projectId}`),
        axios.get(`/api/inventory/project/${projectId}`)
      ]);
      setMaterials(mRes.data.materials);
      setInventory(iRes.data.inventory);
    } catch (error) {
      console.error('Error fetching materials/inventory', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [projectId]);

  const handleAddMaterial = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/materials', { ...form, projectId });
      setShowAddMaterial(false);
      setForm({ name: '', category: '', quantityOrdered: 0, unit: 'bags', unitPrice: 0, vendorName: '' });
      fetchData();
    } catch (error) {
      console.error('Error adding material', error);
    }
  };

  if (loading) return <div className="p-10 text-center animate-pulse tracking-widest text-gray-400">LOADING MATERIALS...</div>;

  return (
    <div className="space-y-10">
      {/* Inventory Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         {inventory.map(item => {
           const percentUsed = (item.usedQuantity / item.totalQuantity) * 100;
           return (
             <div key={item._id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm relative overflow-hidden">
                <div className={`absolute top-0 left-0 h-1 bg-brand-orange-500`} style={{ width: `${100 - percentUsed}%` }}></div>
                <div className="flex justify-between items-start mb-2">
                   <h4 className="font-bold text-brand-blue-900">{item.itemName}</h4>
                   <Package size={16} className="text-gray-300" />
                </div>
                <div className="text-2xl font-black text-brand-blue-900 mb-1">{item.remainingQuantity} <span className="text-xs font-medium text-gray-500">{item.unit}</span></div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">In Stock / {item.totalQuantity} Total</p>
             </div>
           );
         })}
      </div>

      <div className="flex justify-between items-center">
         <h3 className="text-2xl font-bold text-brand-blue-900 flex items-center gap-2">
            <ClipboardCheck className="text-brand-orange-500" /> Order History
         </h3>
         {dbUser?.role === 'engineer' && (
           <Button variant="primary" className="flex items-center gap-2" onClick={() => setShowAddMaterial(!showAddMaterial)}>
              <Plus size={18} /> Add Material Order
           </Button>
         )}
      </div>

      {showAddMaterial && (
        <div className="bg-brand-blue-50 p-6 rounded-xl border border-brand-blue-100 animate-in fade-in slide-in-from-top-4 duration-300">
           <form onSubmit={handleAddMaterial} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Input label="Item Name" placeholder="Cement, Sand, Bricks..." value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                 <Input label="Quantity" type="number" value={form.quantityOrdered} onChange={e => setForm({...form, quantityOrdered: Number(e.target.value)})} />
                 <Input label="Unit" placeholder="bags, tons..." value={form.unit} onChange={e => setForm({...form, unit: e.target.value})} />
              </div>
              <Input label="Unit Price ($)" type="number" value={form.unitPrice} onChange={e => setForm({...form, unitPrice: Number(e.target.value)})} />
              <Input label="Vendor" placeholder="ABC Suppliers" value={form.vendorName} onChange={e => setForm({...form, vendorName: e.target.value})} />
              <div className="md:col-span-2 flex items-end gap-4">
                 <Button type="submit" className="flex-1">Save Order</Button>
                 <Button type="button" variant="secondary" onClick={() => setShowAddMaterial(false)}>Cancel</Button>
              </div>
           </form>
        </div>
      )}

      {/* Materials Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
         <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-gray-100">
               <tr>
                  <th className="px-6 py-4">Item</th>
                  <th className="px-6 py-4">Quantity</th>
                  <th className="px-6 py-4">Price/Unit</th>
                  <th className="px-6 py-4">Total Cost</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Vendor</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {materials.map(m => (
                 <tr key={m._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-brand-blue-900">{m.name}</td>
                    <td className="px-6 py-4 text-sm font-medium">{m.quantityOrdered} {m.unit}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-500">${m.unitPrice}</td>
                    <td className="px-6 py-4 font-bold text-brand-orange-600">${m.totalCost.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{new Date(m.orderDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-semibold">{m.vendorName}</td>
                 </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );
};

export default Materials;
