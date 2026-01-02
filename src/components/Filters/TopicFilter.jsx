import React from 'react';

export default function TopicFilter({ topics, activeTab, setActiveTab }) {
  return (
    <div className="px-8 py-4 flex gap-2 overflow-x-auto no-scrollbar border-b border-white/5 bg-[#0d0d0f]">
      {['All', ...topics].slice(0, 10).map(t => (
        <button
          key={t}
          onClick={() => setActiveTab(t)}
          className={`px-5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
            activeTab === t ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}