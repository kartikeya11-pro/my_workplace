import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { Plus, CreditCard, Calendar, Wallet } from 'lucide-react';

const Payments = ({ projectId, projectBudget }) => {
  const { dbUser } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [form, setForm] = useState({ amount: '', date: new Date().toISOString().split('T')[0], method: 'Cash', notes: '' });

  const fetchPayments = async () => {
    try {
      const response = await axios.get(`/api/payments/project/${projectId}`);
      setPayments(response.data.payments);
    } catch (error) {
      console.error('Error fetching payments', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [projectId]);

  const handleAddPayment = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/payments', { ...form, projectId, amount: Number(form.amount) });
      setShowAddPayment(false);
      setForm({ amount: '', date: new Date().toISOString().split('T')[0], method: 'Cash', notes: '' });
      fetchPayments();
    } catch (error) {
      console.error('Error adding payment', error);
    }
  };

  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
  const balance = projectBudget - totalPaid;

  if (loading) return <div className="p-10 text-center animate-pulse tracking-widest text-gray-400 uppercase font-black">Syncing Payments...</div>;

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-brand-blue-900 p-8 rounded-2xl shadow-xl text-white flex flex-col justify-between">
            <p className="text-xs font-black uppercase tracking-widest text-brand-blue-100 opacity-60 mb-2">Total Project Budget</p>
            <h4 className="text-3xl font-black">${projectBudget.toLocaleString()}</h4>
            <div className="mt-4 pt-4 border-t border-brand-blue-500 flex justify-between items-center">
               <span className="text-xs font-bold text-brand-blue-100 italic">Target Balance</span>
            </div>
         </div>
         <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col justify-between">
            <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Total Amount Received</p>
            <h4 className="text-3xl font-black text-green-600">${totalPaid.toLocaleString()}</h4>
            <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center text-xs text-gray-400 uppercase font-bold tracking-tighter">
               <span>Collected by Engineer</span>
            </div>
         </div>
         <div className="bg-brand-orange-500 p-8 rounded-2xl shadow-xl text-white flex flex-col justify-between">
            <p className="text-xs font-black uppercase tracking-widest text-white/60 mb-2">Outstanding Balance</p>
            <h4 className="text-3xl font-black">${balance.toLocaleString()}</h4>
            <div className="mt-4 pt-4 border-t border-white/20 flex justify-between items-center text-xs font-bold text-white/80">
               <span>Pending Payment</span>
            </div>
         </div>
      </div>

      <div className="flex justify-between items-center">
         <h3 className="text-2xl font-black text-brand-blue-900 uppercase tracking-tight flex items-center gap-3">
            <CreditCard className="text-brand-orange-500" /> Transaction History
         </h3>
         {dbUser?.role === 'engineer' && (
           <Button variant="primary" className="flex items-center gap-2" onClick={() => setShowAddPayment(!showAddPayment)}>
              <Plus size={18} /> Record Payment
           </Button>
         )}
      </div>

      {showAddPayment && (
        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 animate-in zoom-in duration-300">
           <form onSubmit={handleAddPayment} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
              <Input label="Amount ($)" type="number" required value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
              <Input label="Date" type="date" required value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
              <div>
                 <label className="block text-sm font-bold text-brand-blue-900 mb-2">Payment Method</label>
                 <select className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white" value={form.method} onChange={e => setForm({...form, method: e.target.value})}>
                    <option value="Cash">Cash</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="UPI">UPI</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                 </select>
              </div>
              <div className="lg:col-span-1 flex gap-2">
                 <Button type="submit" className="flex-1">Save</Button>
                 <Button type="button" variant="secondary" onClick={() => setShowAddPayment(false)}>Cancel</Button>
              </div>
           </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-lg border border-gray-50 overflow-hidden">
         <table className="w-full text-left">
            <thead className="bg-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-100">
               <tr>
                  <th className="px-8 py-5">Date</th>
                  <th className="px-8 py-5">Amount</th>
                  <th className="px-8 py-5">Method</th>
                  <th className="px-8 py-5">Notes</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {payments.length === 0 ? (
                 <tr>
                    <td colSpan="4" className="px-8 py-20 text-center text-gray-300 font-black uppercase tracking-widest">No payments recorded</td>
                 </tr>
               ) : (
                 payments.map(p => (
                   <tr key={p._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-5 flex items-center gap-3">
                         <Calendar size={16} className="text-gray-300" />
                         <span className="font-bold text-brand-blue-900">{new Date(p.date).toLocaleDateString()}</span>
                      </td>
                      <td className="px-8 py-5 font-black text-green-600 text-lg">${p.amount.toLocaleString()}</td>
                      <td className="px-8 py-5">
                         <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-tighter">{p.method}</span>
                      </td>
                      <td className="px-8 py-5 text-sm text-gray-500 font-medium italic">{p.notes || '-'}</td>
                   </tr>
                 ))
               )}
            </tbody>
         </table>
      </div>
    </div>
  );
};

export default Payments;
