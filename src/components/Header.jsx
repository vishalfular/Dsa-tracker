export default function Header({ search, setSearch, currentSheet, setCurrentSheet, revisionMode, setRevisionMode, onReset }) {
  const sheets = ["All", "Apna College", "Striver", "Love Babbar", "Patterns", "Custom Import"];

  return (
    <header className="h-20 border-b border-white/[0.05] flex items-center px-8 gap-8 bg-[#050507]/50 backdrop-blur-md sticky top-0 z-50">
      {/* Search Bar */}
      <div className="relative group flex-1 max-w-xl">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <svg className="w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        </div>
        <input 
          type="text"
          placeholder="Search questions, topics or companies..."
          className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/40 transition-all"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="absolute right-3 top-2.5 hidden sm:flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded border border-white/10 text-[10px] font-mono text-slate-500">CMD</kbd>
          <kbd className="px-1.5 py-0.5 rounded border border-white/10 text-[10px] font-mono text-slate-500">K</kbd>
        </div>
      </div>

      {/* Sheet Tabs */}
      <nav className="flex items-center gap-1 bg-white/[0.03] p-1 rounded-xl border border-white/[0.05]">
        {sheets.map(sheet => (
          <button
            key={sheet}
            onClick={() => setCurrentSheet(sheet)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
              currentSheet === sheet 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
              : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            {sheet}
          </button>
        ))}
      </nav>

      {/* Revision Toggle */}
      <button 
        onClick={() => setRevisionMode(!revisionMode)}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
          revisionMode 
          ? 'bg-amber-500/10 border-amber-500/50 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]' 
          : 'border-white/5 text-slate-400 hover:border-white/20'
        }`}
      >
        <div className={`w-2 h-2 rounded-full ${revisionMode ? 'bg-amber-500 animate-pulse' : 'bg-slate-600'}`} />
        REVISION
      </button>

      <button onClick={onReset} className="p-2 hover:bg-red-500/10 rounded-lg text-slate-500 hover:text-red-500 transition-colors">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
      </button>
    </header>
  );
}