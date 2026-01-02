export default function QuestionCard({ q, isCompleted, toggleStatus, toggleRevision, updateNotes }) {
  return (
    <div className={`group glass-card rounded-2xl p-5 transition-all duration-300 hover:border-indigo-500/30 hover:bg-white/[0.04] ${isCompleted ? 'opacity-80' : ''}`}>
      <div className="flex items-start gap-5">
        {/* Animated Checkbox */}
        <button 
          onClick={() => toggleStatus(q.id)}
          className={`mt-1 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
            isCompleted 
            ? 'bg-emerald-500 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]' 
            : 'border-white/10 group-hover:border-indigo-500/50'
          }`}
        >
          {isCompleted && <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>}
        </button>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className={`text-base font-bold tracking-tight transition-all ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-100 group-hover:text-indigo-400'}`}>
              {q.title}
            </h3>
            <span className={`text-[10px] font-black px-2 py-0.5 rounded border uppercase tracking-widest ${
              q.difficulty === 'Hard' ? 'border-red-500/30 text-red-500 bg-red-500/5' :
              q.difficulty === 'Medium' ? 'border-amber-500/30 text-amber-500 bg-amber-500/5' :
              'border-emerald-500/30 text-emerald-500 bg-emerald-500/5'
            }`}>
              {q.difficulty}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[11px] font-bold text-indigo-400/80 bg-indigo-500/5 px-2 py-1 rounded-md border border-indigo-500/10">
              {q.topic}
            </span>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 bg-white/5 px-2 py-1 rounded-md border border-white/5">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
              {q.companies}
            </div>
          </div>

          <textarea 
            placeholder="Add a key logic hint here... (e.g. use Sliding Window)"
            className="w-full bg-black/20 border border-white/5 rounded-xl p-3 text-xs text-slate-400 focus:outline-none focus:border-indigo-500/30 transition-all resize-none h-20"
            value={q.notes}
            onChange={(e) => updateNotes(q.id, e.target.value)}
          />
        </div>

        {/* Action Sidebar on Card */}
        <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => toggleRevision(q.id)}
            className={`p-2 rounded-lg transition-colors ${q.needs_revision ? 'text-amber-500 bg-amber-500/10' : 'text-slate-500 hover:bg-white/5'}`}
          >
            <svg className="w-5 h-5" fill={q.needs_revision ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.175 0l-3.976 2.888c-.783.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
          </button>
          <a 
            href={q.url} target="_blank" rel="noreferrer"
            className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-white/5 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          </a>
        </div>
      </div>
    </div>
  );
}