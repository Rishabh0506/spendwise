import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Moon } from 'lucide-react';

const Settings = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-white pb-8">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>
      
      <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-700">
        <div className="flex items-center space-x-3 mb-6">
          <User className="text-blue-400" />
          <h2 className="text-xl font-semibold">Profile Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Full Name</label>
            <input type="text" disabled value="Demo User" className="w-full bg-slate-700/50 border border-slate-600 rounded p-2 text-slate-300 cursor-not-allowed" />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Email</label>
            <input type="email" disabled value="demo@spendwise.com" className="w-full bg-slate-700/50 border border-slate-600 rounded p-2 text-slate-300 cursor-not-allowed" />
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-700">
        <div className="flex items-center space-x-3 mb-6">
          <Moon className="text-purple-400" />
          <h2 className="text-xl font-semibold">Preferences</h2>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-slate-700">
          <div>
            <p className="font-medium">Dark Mode</p>
            <p className="text-sm text-slate-400">Toggle dark theme across the app</p>
          </div>
          <div className="relative inline-block w-12 mr-2 align-middle select-none">
            <input type="checkbox" checked readOnly className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer" />
            <label className="toggle-label block overflow-hidden h-6 rounded-full bg-blue-500 cursor-pointer"></label>
          </div>
        </div>
        <div className="flex items-center justify-between py-4">
          <div>
            <p className="font-medium">Email Notifications</p>
            <p className="text-sm text-slate-400">Receive weekly spending summaries</p>
          </div>
          <div className="relative inline-block w-12 mr-2 align-middle select-none">
            <input type="checkbox" disabled className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-slate-400 border-4 appearance-none cursor-not-allowed" />
            <label className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-600 cursor-not-allowed"></label>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-700 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <h2 className="text-xl font-semibold text-red-400 flex items-center space-x-2">
            <LogOut size={20} />
            <span>Sign Out</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">End your current session safely.</p>
        </div>
        <button onClick={handleLogout} className="px-6 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded hover:bg-red-500/20 transition-colors">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Settings;
