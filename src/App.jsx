import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from './supabaseClient';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TopicFilter from './components/Filters/TopicFilter';
import CompanyFilter from './components/Filters/CompanyFilter';
import QuestionCard from './components/QuestionCard';
import Auth from './components/Auth';

// Data
import { SEED_QUESTIONS } from './data/seedData';

export default function App() {
  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [currentSheet, setCurrentSheet] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState('All');
  const [revisionMode, setRevisionMode] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  // --- 1. Auth Management ---
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_ev, session) => setSession(session));
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) initializeData();
  }, [session]);

  const initializeData = async () => {
    setLoading(true);
    await seedDatabaseIfNeeded(); 
    await fetchData();
    setLoading(false);
  };

  // --- 2. Database Seeding (Admin-level Global Questions) ---
  const seedDatabaseIfNeeded = async () => {
    const { count } = await supabase.from('questions').select('*', { count: 'exact', head: true });
    if (count === 0) {
      // Global questions are inserted without user_id (NULL)
      await supabase.from('questions').insert(SEED_QUESTIONS);
    }
  };

  // --- 3. Master Fetching (Global + Private) ---
  const fetchData = async () => {
    if (!session?.user?.id) return;
    try {
      const { data: qs, error: qError } = await supabase.from('questions').select('*');
      if (qError) throw qError;

      const { data: progress, error: pError } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', session.user.id);
      if (pError) throw pError;

      const merged = qs.map(q => {
        const userStatus = progress?.find(p => p.question_id === q.id);
        return {
          ...q,
          is_completed: userStatus?.is_completed || false,
          needs_revision: userStatus?.needs_revision || false,
          notes: userStatus?.notes || "",
          completed_at: userStatus?.completed_at || null
        };
      });

      setQuestions(merged);
    } catch (err) {
      console.error("Fetch Error:", err.message);
    }
  };

  // --- 4. Sync Handlers ---
  const syncProgress = async (qId, updates) => {
    const { error } = await supabase
      .from('user_progress')
      .upsert({ user_id: session.user.id, question_id: qId, ...updates }, { onConflict: 'user_id, question_id' });

    if (!error) {
      setQuestions(prev => prev.map(q => q.id === qId ? { ...q, ...updates } : q));
    }
  };

  const toggleStatus = (id) => {
    const q = questions.find(item => item.id === id);
    const isNowDone = !q.is_completed;
    syncProgress(id, { is_completed: isNowDone, completed_at: isNowDone ? new Date().toISOString() : null });
  };

  const toggleRevision = (id) => {
    const q = questions.find(item => item.id === id);
    syncProgress(id, { needs_revision: !q.needs_revision });
  };

  const updateNotes = (id, newNote) => syncProgress(id, { notes: newNote });

  // --- 5. Private CSV Upload ---
  const handleCSVUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !session?.user?.id) return;

    const userId = session.user.id;
    const reader = new FileReader();
    
    reader.onload = async (ev) => {
      try {
        const text = ev.target.result;
        const lines = text.split(/\r?\n/).filter(l => l.trim() !== "");
        const headerLine = lines[0].toLowerCase();
        
        const qIdx = headerLine.split(',').findIndex(h => h.includes('question'));
        const tIdx = headerLine.split(',').findIndex(h => h.includes('topic'));
        const cIdx = headerLine.split(',').findIndex(h => h.includes('compan'));

        const newBatch = lines.slice(1).map(line => {
          const parts = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(p => p.replace(/^"|"$/g, '').trim());
          if (!parts[qIdx]) return null;

          return {
            title: parts[qIdx],
            topic: parts[tIdx] || "General",
            difficulty: line.toLowerCase().includes('hard') ? 'Hard' : line.toLowerCase().includes('medium') ? 'Medium' : 'Easy',
            companies: parts[cIdx] || "N/A",
            url: "#",
            sheet_name: "Custom Import",
            user_id: userId
          };
        }).filter(Boolean);

        const { error } = await supabase.from('questions').insert(newBatch);
        if (error) throw error;

        alert(`Success! ${newBatch.length} private questions added.`);
        fetchData();
        setCurrentSheet("Custom Import");
      } catch (err) {
        alert("Upload Error: " + err.message);
      }
    };
    reader.readAsText(file);
  };

  // --- 6. Advanced Stats & Progress Logic ---
  const stats = useMemo(() => {
    const today = new Date().toDateString();
    const completedAll = questions.filter(q => q.is_completed);

    const sheetNames = ["Apna College", "Striver", "Love Babbar", "Patterns", "Custom Import"];
    const sheetStats = sheetNames.map(name => {
      const qInSheet = questions.filter(q => q.sheet_name === name);
      return {
        name,
        total: qInSheet.length,
        done: qInSheet.filter(q => q.is_completed).length
      };
    }).filter(s => s.total > 0);

    return {
      done: completedAll.length,
      doneToday: questions.filter(q => q.completed_at && new Date(q.completed_at).toDateString() === today).length,
      sheetStats,
      easy: completedAll.filter(q => q.difficulty === 'Easy').length,
      medium: completedAll.filter(q => q.difficulty === 'Medium').length,
      hard: completedAll.filter(q => q.difficulty === 'Hard').length
    };
  }, [questions]);

  // --- 7. Final Filter Logic ---
  const sheetQuestions = useMemo(() => {
    if (currentSheet === 'All') return questions;
    return questions.filter(q => q.sheet_name === currentSheet);
  }, [questions, currentSheet]);

  const filtered = useMemo(() => {
    return sheetQuestions.filter(q => {
      const sMatch = q.title.toLowerCase().includes(search.toLowerCase()) || q.companies?.toLowerCase().includes(search.toLowerCase());
      const tMatch = activeTab === 'All' || q.topic === activeTab;
      const rMatch = revisionMode ? q.needs_revision : true;
      const cMatch = selectedCompany === 'All' || q.companies?.toLowerCase().includes(selectedCompany.toLowerCase());
      return sMatch && tMatch && rMatch && cMatch;
    });
  }, [sheetQuestions, search, activeTab, revisionMode, selectedCompany]);

  const availableCompanies = useMemo(() => {
    const allStrings = sheetQuestions.map(q => q.companies || "").join(' ');
    const common = ['Amazon', 'Google', 'Microsoft', 'Facebook', 'Adobe', 'Flipkart', 'Apple', 'Netflix'];
    return common.filter(c => allStrings.toLowerCase().includes(c.toLowerCase()));
  }, [sheetQuestions]);

  if (!session) return <Auth />;
  if (loading) return <div className="h-screen bg-[#050507] flex items-center justify-center text-indigo-500 font-black tracking-widest animate-pulse">SYNCING ARCHIVE...</div>;

  return (
    <div className="flex min-h-screen bg-[#050507] text-slate-100 font-sans antialiased">
      <Sidebar 
        stats={stats} 
        handleCSVUpload={handleCSVUpload} 
        userEmail={session.user.email} 
      />

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header 
          search={search} setSearch={setSearch} 
          currentSheet={currentSheet} setCurrentSheet={setCurrentSheet}
          revisionMode={revisionMode} setRevisionMode={setRevisionMode}
          onReset={async () => { if(confirm('Logout?')) await supabase.auth.signOut(); }} 
        />

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-6xl mx-auto">
            
            {/* --- THE STATS GRID --- */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Solved', val: stats.done, color: 'text-indigo-400' },
                { label: 'Easy', val: stats.easy, color: 'text-emerald-400' },
                { label: 'Medium', val: stats.medium, color: 'text-amber-400' },
                { label: 'Hard', val: stats.hard, color: 'text-rose-400' },
              ].map((s, i) => (
                <div key={i} className="glass-card rounded-2xl p-6 flex flex-col items-center border border-white/[0.05] bg-white/[0.02]">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">{s.label}</span>
                  <span className={`text-3xl font-black ${s.color}`}>{s.val}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 mb-8">
              <TopicFilter topics={Array.from(new Set(sheetQuestions.map(q => q.topic)))} activeTab={activeTab} setActiveTab={setActiveTab} />
              <CompanyFilter companies={availableCompanies} selectedCompany={selectedCompany} setSelectedCompany={setSelectedCompany} />
            </div>

            <div className="grid grid-cols-1 gap-4 pb-20">
              {filtered.map((q) => (
                <QuestionCard 
                  key={q.id} q={q} 
                  isCompleted={q.is_completed} 
                  toggleStatus={toggleStatus} 
                  toggleRevision={toggleRevision}
                  updateNotes={updateNotes}
                />
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-20 bg-white/[0.01] rounded-3xl border border-dashed border-white/5">
                  <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No questions found matching your criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}