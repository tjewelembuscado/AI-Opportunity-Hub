import React, { useState } from 'react';
import { DEPARTMENTS } from '../constants';
import { Complexity, Recommendation, Scores } from '../types';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Info, HelpCircle, Save, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface AddIdeaFormProps {
  user: any;
  onSuccess: () => void;
}

export default function AddIdeaForm({ user, onSuccess }: AddIdeaFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    department: DEPARTMENTS[0],
    description: '',
    painPoint: '',
    benefit: '',
    kpis: '',
    complexity: 'Low' as Complexity,
  });

  const [scores, setScores] = useState<Scores>({
    reach: 5,
    impact: 5,
    feasibility: 5
  });

  const calculateRecommendation = (s: Scores): Recommendation => {
    const total = (s.reach * s.impact * s.feasibility) / 1000;
    if (total >= 0.5) return 'Pursue';
    if (total >= 0.3) return 'Pilot';
    if (total >= 0.15) return 'Refine';
    return 'Park';
  };

  const currentRecommendation = calculateRecommendation(scores);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const kpiArray = formData.kpis.split(',').map(k => k.trim()).filter(k => k.length > 0);
      
      await addDoc(collection(db, 'useCases'), {
        ...formData,
        kpis: kpiArray,
        scores,
        recommendation: currentRecommendation,
        submittedBy: user.email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
      }, 2000);
    } catch (error) {
      console.error('Error saving idea:', error);
      alert('Failed to save idea. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-3xl bg-white p-12 text-center shadow-xl border border-slate-100"
      >
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-slate-900">Idea Submitted!</h2>
        <p className="text-slate-600 font-medium">Your AI opportunity has been logged and scored.</p>
        <p className="mt-4 text-sm text-slate-400">Redirecting to dashboard...</p>
      </motion.div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-10 w-full">
      <div className="mb-12">
        <h2 className="text-4xl font-black uppercase tracking-tighter italic leading-none text-slate-900 mb-2">Configure Opportunity</h2>
        <p className="text-slate-500 font-medium">Input parameters to generate a systematic strategic score.</p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-10 border border-slate-300 bg-white p-8 md:p-12 shadow-sm">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <div className="h-6 w-1 whitespace-nowrap bg-indigo-600"></div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Basic Configuration</h4>
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Opportunity Title</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Sales Call Summarizer"
                    className="w-full border-2 border-slate-200 px-4 py-3 outline-none transition-all focus:border-indigo-600 font-bold tracking-tight uppercase text-sm"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Department Node</label>
                  <select
                    required
                    className="w-full border-2 border-slate-200 px-4 py-3 outline-none transition-all focus:border-indigo-600 font-bold tracking-tight uppercase text-sm bg-white"
                    value={formData.department}
                    onChange={e => setFormData({ ...formData, department: e.target.value })}
                  >
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-10">
              <div className="space-y-2 text-sm">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">System Description</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Core functional specification..."
                  className="w-full border-2 border-slate-200 px-4 py-3 outline-none transition-all focus:border-indigo-600 font-medium text-slate-600"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Primary Friction / Pain Point</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Current operational bottleneck..."
                    className="w-full border-2 border-slate-200 px-4 py-3 outline-none transition-all focus:border-indigo-600 font-medium text-slate-600 text-sm italic"
                    value={formData.painPoint}
                    onChange={e => setFormData({ ...formData, painPoint: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Anticipated Benefit</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Efficiency or capability gain..."
                    className="w-full border-2 border-slate-200 px-4 py-3 outline-none transition-all focus:border-indigo-600 font-medium text-slate-600 text-sm"
                    value={formData.benefit}
                    onChange={e => setFormData({ ...formData, benefit: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Target KPIs (Comma Separated)</label>
                <input
                  type="text"
                  placeholder="e.g. SLA, Accuracy, THROUGHPUT"
                  className="w-full border-2 border-slate-200 px-4 py-3 outline-none transition-all focus:border-indigo-600 font-black uppercase text-xs tracking-widest"
                  value={formData.kpis}
                  onChange={e => setFormData({ ...formData, kpis: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Development Complexity</label>
                <select
                  className="w-full border-2 border-slate-200 px-4 py-3 outline-none transition-all focus:border-indigo-600 font-bold uppercase text-sm bg-white"
                  value={formData.complexity}
                  onChange={e => setFormData({ ...formData, complexity: e.target.value as Complexity })}
                >
                  <option value="Low">Low Complexity</option>
                  <option value="Medium">Medium Complexity</option>
                  <option value="High">High Complexity</option>
                </select>
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="flex w-full items-center justify-center gap-3 bg-slate-900 py-4 font-black uppercase tracking-widest text-white shadow-geometric hover:bg-indigo-600 transition-all active:translate-y-1 disabled:opacity-50"
            >
              {loading ? 'Processing...' : (
                <>
                  <Save size={18} />
                  Archive Opportunity
                </>
              )}
            </button>
          </form>
        </div>

        <div className="space-y-8">
          <div className="border border-slate-300 bg-white p-8 shadow-sm">
            <h3 className="mb-10 flex items-center gap-3 text-lg font-black uppercase tracking-tighter text-slate-900 border-b-2 border-slate-900 pb-2 italic">
              Strategy Scorer
            </h3>
            
            <div className="space-y-10">
              <ScoreSlider
                label="Reach"
                description="Breadth of impact across user base / nodes."
                value={scores.reach}
                onChange={val => setScores({ ...scores, reach: val })}
              />
              <ScoreSlider
                label="Impact"
                description="Depth of efficiency or value generation."
                value={scores.impact}
                onChange={val => setScores({ ...scores, impact: val })}
              />
              <ScoreSlider
                label="Feasibility"
                description="Technical readiness and implementation ease."
                value={scores.feasibility}
                onChange={val => setScores({ ...scores, feasibility: val })}
              />
            </div>

            <div className="mt-12 bg-indigo-900 p-8 text-white shadow-geometric">
              <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-3">Model Recommendation</p>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black uppercase italic tracking-tighter">
                  {currentRecommendation === 'Pursue' ? 'PURSUE NOW' :
                   currentRecommendation === 'Pilot' ? 'PILOT READY' :
                   currentRecommendation === 'Refine' ? 'REFINE SCOPE' : 'PARKED'}
                </span>
                <HelpCircle className="opacity-20" size={32} />
              </div>
            </div>
          </div>

          <div className="p-8 border-2 border-dashed border-slate-200 text-center">
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">System Metadata</p>
            <p className="text-sm font-bold text-slate-500 mt-2 italic">ID: SYSTEM-GEN-Opportunity</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreSlider({ label, description, value, onChange }: { label: string, description: string, value: number, onChange: (v: number) => void }) {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</label>
        <span className="text-lg font-black text-indigo-600 italic leading-none">{value}<span className="text-[10px] opacity-30">/10</span></span>
      </div>
      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight leading-tight">{description}</p>
      <input
        type="range"
        min="1"
        max="10"
        value={value}
        onChange={e => onChange(parseInt(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none bg-slate-200 accent-indigo-600 rounded-none shadow-inner"
      />
    </div>
  );
}

const BarChart3 = ({ className, size }: { className?: string, size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>
  </svg>
);
