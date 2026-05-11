import React, { useState, useEffect } from 'react';
import { UseCase } from '../types';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { SEED_USE_CASES, DEPARTMENTS } from '../constants';
import UseCaseCard from './UseCaseCard';
import { Search, Filter, Sparkles, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface DashboardProps {
  onSelectUseCase: (useCase: UseCase) => void;
}

export default function Dashboard({ onSelectUseCase }: DashboardProps) {
  const [useCases, setUseCases] = useState<UseCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Combine seed data with Firestore dynamic data
    const q = query(collection(db, 'useCases'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const dbUseCases = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as UseCase[];

      const seeds = SEED_USE_CASES.map((uc, i) => ({
        id: `seed-${i}`,
        ...uc,
        isSeed: true,
      })) as UseCase[];

      // Filter out seeds that might have been "added" as real entries (though unlikely in this MVP)
      setUseCases([...dbUseCases, ...seeds]);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredUseCases = useCases.filter(uc => {
    const matchesTab = activeTab === 'All' || uc.department === activeTab;
    const matchesSearch = uc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         uc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getDepartmentStats = () => {
    const stats: Record<string, number> = {};
    useCases.forEach(uc => {
      stats[uc.department] = (stats[uc.department] || 0) + 1;
    });
    return stats;
  };

  const stats = getDepartmentStats();

  return (
    <div className="flex flex-1 overflow-hidden w-full">
      {/* Sidebar: Systematic Dept Filter */}
      <aside className="hidden w-72 border-r border-slate-300 bg-white md:flex flex-col shrink-0">
        <div className="p-8 border-b border-slate-100">
          <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-6 italic">Departments</p>
          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('All')}
              className={cn(
                "w-full flex items-center justify-between group px-4 py-3 text-sm font-bold transition-all uppercase tracking-tighter",
                activeTab === 'All' ? "bg-indigo-50 text-indigo-700 border-r-4 border-indigo-600" : "text-slate-600 hover:bg-slate-50"
              )}
            >
              <span>All Areas</span>
              <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-black", activeTab === 'All' ? "bg-indigo-200" : "bg-slate-100")}>
                {useCases.length}
              </span>
            </button>
            {DEPARTMENTS.map(dept => (
              <button
                key={dept}
                onClick={() => setActiveTab(dept)}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 text-sm font-bold transition-all uppercase tracking-tighter",
                  activeTab === dept ? "bg-indigo-50 text-indigo-700 border-r-4 border-indigo-600" : "text-slate-600 hover:bg-slate-50"
                )}
              >
                <span className="truncate mr-2">{dept}</span>
                <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-black min-w-[20px]", activeTab === dept ? "bg-indigo-200" : "bg-slate-100")}>
                  {stats[dept] || 0}
                </span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto p-8 bg-slate-50 border-t border-slate-200">
          <div className="p-6 border-2 border-dashed border-slate-300 text-center bg-white shadow-geometric-sm">
            <p className="text-[10px] text-slate-500 uppercase font-black mb-1">Strategy Alignment</p>
            <p className="text-xl font-black uppercase tracking-tighter italic">FY26 Q3 Focus</p>
          </div>
        </div>
      </aside>

      {/* Main Content: Catalog Grid */}
      <main className="flex-1 bg-slate-50 overflow-y-auto p-6 md:p-10 relative">
        <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h2 className="text-4xl font-black uppercase leading-none tracking-tighter italic">Use Case Catalog</h2>
            <p className="text-slate-500 mt-3 font-medium">Systematic review and scoring of enterprise AI high-impact opportunities.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-widest">
            <span className="px-3 py-1.5 bg-emerald-100 text-emerald-700 border border-emerald-200">PURSUING</span>
            <span className="px-3 py-1.5 bg-indigo-100 text-indigo-700 border border-indigo-200">STAGED</span>
            <span className="px-3 py-1.5 bg-slate-200 text-slate-600 border border-slate-300">CATALOGUED</span>
          </div>
        </div>

        {/* Mobility Search (Visible on small screens or as a quick global tool) */}
        <div className="mb-8 relative max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search catalog by title or keywords..."
            className="w-full border-2 border-slate-300 bg-white py-4 pl-12 pr-4 text-sm font-bold uppercase tracking-tight outline-none transition-all focus:border-indigo-600 focus:ring-0 shadow-geometric-sm placeholder:text-slate-300"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {[1,2,3,4].map(i => <div key={i} className="h-64 border border-slate-200 bg-white animate-pulse"></div>)}
          </div>
        ) : filteredUseCases.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-3 pb-20">
            {filteredUseCases.map((uc) => (
              <UseCaseCard key={uc.id} useCase={uc} onClick={onSelectUseCase} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center border-2 border-dashed border-slate-200">
            <Filter size={48} className="text-slate-200 mb-6" />
            <h3 className="text-2xl font-black uppercase italic tracking-tighter text-slate-400">Zero matches found</h3>
            <p className="text-slate-400 font-bold uppercase text-[10px] mt-2">Adjust system filters to expand search</p>
          </div>
        )}
      </main>
    </div>
  );
}
