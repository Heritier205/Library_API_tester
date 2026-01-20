
import React, { useState } from 'react';
import { EntityType } from '../types';
import BookManager from './BookManager';
import UserManager from './UserManager';
import LoanManager from './LoanManager';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<EntityType>('books');
  const [baseUrl, setBaseUrl] = useState('http://localhost:8080');

  const tabs = [
    { id: 'books', label: 'Books', icon: 'fa-book' },
    { id: 'users', label: 'Users', icon: 'fa-users' },
    { id: 'loans', label: 'Loans', icon: 'fa-hand-holding-heart' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col shrink-0">
        <div className="p-6">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <i className="fas fa-university text-blue-400"></i>
            LibManager
          </h1>
          <p className="text-slate-400 text-xs mt-1 uppercase tracking-widest font-semibold">Admin Panel</p>
        </div>

        <nav className="flex-1 mt-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as EntityType)}
              className={`w-full flex items-center gap-4 px-6 py-4 transition-all ${
                activeTab === tab.id 
                ? 'bg-blue-600 text-white border-r-4 border-blue-300' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <i className={`fas ${tab.icon} w-5`}></i>
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 bg-slate-800/50 m-4 rounded-lg border border-slate-700">
          <label className="text-[10px] text-slate-500 uppercase font-bold mb-1 block">API Base URL</label>
          <input 
            type="text" 
            value={baseUrl} 
            onChange={(e) => setBaseUrl(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-blue-300 focus:outline-none focus:border-blue-500"
          />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-slate-50 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <div>
            <h2 className="text-xl font-bold text-slate-800 capitalize">{activeTab} Management</h2>
            <p className="text-sm text-slate-500">Control and test your library API resources.</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 text-xs font-medium px-3 py-1 bg-green-100 text-green-700 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              API Connected
            </span>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'books' && <BookManager />}
          {activeTab === 'users' && <UserManager />}
          {activeTab === 'loans' && <LoanManager />}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
