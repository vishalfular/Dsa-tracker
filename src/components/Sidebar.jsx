import React from 'react';

export default function Sidebar({ stats, handleCSVUpload, userEmail }) {
  const SheetProgress = ({ name, done, total }) => {
    const percentage = Math.round((done / total) * 100) || 0;
    return (
      <div className="mb-6 group">
        <div className="flex justify-between items-end mb-2">
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-indigo-400 transition-colors">
            {name}
          </span>
          <span className="text-[10px] font-mono text-slate-400 bg-white/5 px-1.5 py-0.5 rounded">
            {done}/{total}
          </span>
        </div>
        <div className="h-1.5 w-full bg-white/[0.03] rounded-full overflow-hidden border border-white/[0.05]">
          <div 
            className="h-full bg-gradient-to-r from-indigo-600 via-violet-500 to-fuchsia-500 transition-all duration-1000 shadow-[0_0_10px_rgba(79,70,229,0.4)]"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <aside className="w-72 bg-[#050507] border-r border-white/[0.05] flex flex-col h-screen sticky top-0">
      {/* Brand Section */}
      <div className="p-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl flex items-center justify-center font-black text-white text-xl shadow-xl shadow-indigo-900/20 ring-1 ring-white/20">
            A
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-white leading-none">ALGO<span className="text-indigo-500">QUEST</span></h1>
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em]">Pro Version</span>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="flex-1 overflow-y-auto px-8 py-2 custom-scrollbar">
        <div className="mb-10">
          <h2 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
            Curriculum
          </h2>
          {stats.sheetStats?.map(sheet => (
            <SheetProgress key={sheet.name} name={sheet.name} done={sheet.done} total={sheet.total} />
          ))}
        </div>

        {/* Upload Box */}
        <label className="group relative flex flex-col items-center justify-center w-full h-32 border border-dashed border-white/10 rounded-2xl hover:border-indigo-500/50 hover:bg-indigo-500/[0.02] transition-all cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/0 to-indigo-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity" />
          <svg className="w-6 h-6 text-slate-500 group-hover:text-indigo-400 mb-2 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
          </svg>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-indigo-400">Push CSV Data</p>
          <input type="file" className="hidden" accept=".csv" onChange={handleCSVUpload} />
        </label>
      </div>

      {/* User Profile Section */}
      <div className="p-6 border-t border-white/[0.05] bg-white/[0.01]">
        <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/[0.03] transition-colors group cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 border border-white/10 flex items-center justify-center text-xs font-bold text-slate-300">
            {userEmail?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-200 truncate">{userEmail}</p>
            <p className="text-[10px] font-medium text-slate-500">Personal Account</p>
          </div>
        </div>
      </div>
    </aside>
  );
}