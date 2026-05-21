import React, { useEffect, useState } from 'react';
import { expenseAPI } from '../utils/api';
import { CATEGORY_MAPPINGS, formatCurrency, formatDate } from '../utils/constants';
import { Edit2, Trash2, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import ExpenseModal from '../components/ExpenseModal';

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const fetchExpenses = async () => {
    try {
      const res = await expenseAPI.getAll();
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleOpenAdd = () => {
    setEditData(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (expense) => {
    setEditData(expense);
    setModalOpen(true);
  };

  const handleSaveModal = async (data) => {
    try {
      if (editData) {
        await expenseAPI.update(editData._id, data);
      } else {
        await expenseAPI.create(data);
      }
      setModalOpen(false);
      fetchExpenses();
      toast.success(editData ? 'Expense updated!' : 'Expense added!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to save expense. Is the backend running?');
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await expenseAPI.delete(deleteId);
      setDeleteId(null);
      fetchExpenses();
      toast.success('Expense deleted!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete expense.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 text-white pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <h1 className="text-3xl font-bold mb-4 md:mb-0">Expenses</h1>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-lg font-medium transition shadow-lg shadow-blue-500/20"
        >
          <Plus size={20} />
          <span>Add Expense</span>
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-400">Loading...</div>
      ) : expenses.length === 0 ? (
        <div className="bg-slate-800 rounded-xl p-16 text-center border border-slate-700 shadow-sm">
          <h2 className="text-xl font-semibold mb-2">No expenses yet</h2>
          <p className="text-slate-400 mb-6">Start tracking your spending by adding your first expense.</p>
          <button onClick={handleOpenAdd} className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition font-medium">
            Add Expense
          </button>
        </div>
      ) : (
        <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-slate-900/50 text-slate-400 border-b border-slate-700">
                  <th className="py-4 px-6 font-medium">Date</th>
                  <th className="py-4 px-6 font-medium">Category</th>
                  <th className="py-4 px-6 font-medium w-full min-w-[200px]">Description</th>
                  <th className="py-4 px-6 font-medium text-right">Amount</th>
                  <th className="py-4 px-6 font-medium text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {expenses.map(exp => {
                  const Icon = CATEGORY_MAPPINGS[exp.category]?.icon;
                  const color = CATEGORY_MAPPINGS[exp.category]?.color || '#95A5A6';
                  return (
                    <tr key={exp._id} className="hover:bg-slate-700/40 transition-colors group">
                      <td className="py-4 px-6 text-slate-300">{formatDate(exp.date)}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="p-1.5 rounded bg-slate-700/50">
                            {Icon && <Icon style={{ color }} size={16} />}
                          </div>
                          <span className="font-medium">{exp.category}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-400 truncate max-w-xs">{exp.description || '-'}</td>
                      <td className="py-4 px-6 text-right font-semibold">{formatCurrency(exp.amount)}</td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleOpenEdit(exp)} className="text-slate-400 hover:text-blue-400 transition-colors" title="Edit">
                            <Edit2 size={18} />
                          </button>
                          <button onClick={() => setDeleteId(exp._id)} className="text-slate-400 hover:text-red-400 transition-colors" title="Delete">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <div className="bg-slate-800 rounded-lg p-6 w-full max-w-sm text-white border border-slate-700 shadow-xl">
            <h3 className="text-xl font-bold mb-2">Delete Expense?</h3>
            <p className="text-slate-400 mb-6">Are you sure you want to delete this expense? This action cannot be undone and will update your budget calculations.</p>
            <div className="flex justify-end space-x-3">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 bg-slate-600 hover:bg-slate-500 rounded transition">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded transition">Delete</button>
            </div>
          </div>
        </div>
      )}

      <ExpenseModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onSave={handleSaveModal} 
        initialData={editData} 
      />
    </div>
  );
};

export default Expenses;
