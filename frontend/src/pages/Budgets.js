import React, { useEffect, useState } from 'react';
import { budgetAPI } from '../utils/api';
import { CATEGORIES, CATEGORY_MAPPINGS, formatCurrency } from '../utils/constants';
import { Edit2, Trash2, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const Budgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ category: CATEGORIES[0], monthlyLimit: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchBudgets = async () => {
    try {
      const res = await budgetAPI.getAll();
      setBudgets(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.monthlyLimit) return;
    try {
      await budgetAPI.save({ category: formData.category, monthlyLimit: parseFloat(formData.monthlyLimit) });
      setFormData({ category: CATEGORIES[0], monthlyLimit: '' });
      setIsEditing(false);
      fetchBudgets();
      toast.success(isEditing ? 'Budget updated!' : 'Budget set!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to save budget. Is the backend running?');
    }
  };

  const handleEdit = (b) => {
    setFormData({ category: b.category, monthlyLimit: b.monthlyLimit });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await budgetAPI.delete(deleteId);
      setDeleteId(null);
      fetchBudgets();
      toast.success('Budget deleted!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete budget.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 text-white pb-10">
      <h1 className="text-3xl font-bold">Budgets</h1>

      {/* Form */}
      <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-700">
        <h2 className="text-xl font-semibold mb-4">{isEditing ? 'Update Budget' : 'Set New Budget'}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm text-slate-400 mb-1">Category</label>
            <select 
              value={formData.category} 
              onChange={e => setFormData({...formData, category: e.target.value})}
              className="w-full bg-slate-700 border border-slate-600 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              disabled={isEditing}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex-1 w-full">
            <label className="block text-sm text-slate-400 mb-1">Monthly Limit</label>
            <input 
              type="number" 
              min="1"
              step="0.01" 
              required
              value={formData.monthlyLimit}
              onChange={e => setFormData({...formData, monthlyLimit: e.target.value})}
              className="w-full bg-slate-700 border border-slate-600 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 5000"
            />
          </div>
          <div className="flex space-x-2 w-full md:w-auto">
            {isEditing && (
              <button 
                type="button" 
                onClick={() => { setIsEditing(false); setFormData({ category: CATEGORIES[0], monthlyLimit: '' }); }}
                className="px-4 py-2 bg-slate-600 hover:bg-slate-500 rounded flex-1 md:flex-none transition-colors"
              >
                Cancel
              </button>
            )}
            <button 
              type="submit" 
              className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded flex-1 md:flex-none flex items-center justify-center space-x-2 transition-colors"
            >
              <Plus size={18} />
              <span>{isEditing ? 'Save' : 'Set Budget'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : budgets.length === 0 ? (
        <div className="bg-slate-800 rounded-xl p-10 text-center text-slate-400 border border-slate-700">
          No budgets set yet. Create one above!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {budgets.map(b => {
            const Icon = CATEGORY_MAPPINGS[b.category]?.icon;
            const color = CATEGORY_MAPPINGS[b.category]?.color || '#95A5A6';
            const left = b.monthlyLimit - b.currentMonthSpent;
            const pct = Math.min((b.currentMonthSpent / b.monthlyLimit) * 100, 100);
            const isExceeded = pct >= 100;
            const isWarning = pct >= 80 && !isExceeded;

            return (
              <div key={b._id} className="bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-700 relative group transition hover:border-slate-500">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-slate-700">
                      {Icon && <Icon style={{ color }} size={24} />}
                    </div>
                    <h3 className="text-lg font-semibold">{b.category}</h3>
                  </div>
                  <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(b)} className="text-slate-400 hover:text-blue-400"><Edit2 size={18} /></button>
                    <button onClick={() => setDeleteId(b._id)} className="text-slate-400 hover:text-red-400"><Trash2 size={18} /></button>
                  </div>
                </div>

                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-400">Spent: <strong className="text-white">{formatCurrency(b.currentMonthSpent)}</strong></span>
                  <span className="text-slate-400">Limit: <strong className="text-white">{formatCurrency(b.monthlyLimit)}</strong></span>
                </div>

                <div className="w-full bg-slate-700 rounded-full h-2.5 mb-2 overflow-hidden">
                  <div 
                    className={`h-2.5 rounded-full ${isExceeded ? 'bg-red-500' : isWarning ? 'bg-yellow-500' : 'bg-blue-500'}`} 
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>

                <div className="text-right text-xs font-medium">
                  {isExceeded ? (
                    <span className="text-red-400">Exceeded by {formatCurrency(Math.abs(left))}</span>
                  ) : (
                    <span className={isWarning ? 'text-yellow-400' : 'text-green-400'}>{formatCurrency(left)} remaining</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Dialog */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <div className="bg-slate-800 rounded-lg p-6 w-full max-w-sm text-white border border-slate-700 shadow-xl">
            <h3 className="text-xl font-bold mb-2">Delete Budget?</h3>
            <p className="text-slate-400 mb-6">Are you sure you want to remove this budget? Your expenses will remain, but budget tracking for this category will stop.</p>
            <div className="flex justify-end space-x-3">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 bg-slate-600 hover:bg-slate-500 rounded transition">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded transition">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Budgets;
