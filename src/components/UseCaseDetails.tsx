import React from 'react';
import { UseCase } from '../types';
import { X, CheckCircle, Target, TrendingUp, Cpu, User, Calendar, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface UseCaseDetailsProps {
  useCase: UseCase;
  onClose: () => void;
}

export default function UseCaseDetails({ useCase, onClose }: UseCaseDetailsProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={e => e.stopPropagation()}
        className="relative max-h-[95vh] w-full max-w-5xl overflow-hidden border border-slate-300 bg-white shadow-2xl flex flex-col md:flex-row"
      >
        <button
          onClick={onClose}
          className="absolute right-6 top-6 z-10 p-2 text-slate-400 hover:text-slate-900 border border-slate-200 bg-white transition-colors"
        >
          <X size={24} />
        </button>

        {/* Info Column */}
        <div className="flex-1 overflow-y-auto p-10 md:p-14 md:border-r border-slate-200">
          <div className="mb-10">
            <span className="mb-4 inline-block font-black uppercase tracking-widest text-[10px] text-indigo-600 border-b-2 border-indigo-600 pb-1">
              {useCase.department} // Systematic Opportunity
            </span>
            <h2 className="text-4xl font-black tracking-tighter uppercase italic leading-none text-slate-900">
              {useCase.title}
            </h2>
          </div>

          <div className="space-y-12">
            <section>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-6 w-1 whitespace-nowrap bg-indigo-600"></div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Problem Definition</h4>
              </div>
              <p className="text-xl leading-relaxed text-slate-700 font-medium italic border-l-4 border-slate-100 pl-6">
                "{useCase.painPoint}"
              </p>
            </section>

            <section>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-6 w-1 whitespace-nowrap bg-indigo-600"></div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Technical Context</h4>
              </div>
              <p className="text-slate-600 leading-relaxed font-semibold">
                {useCase.description}
              </p>
            </section>

            <section>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-6 w-1 whitespace-nowrap bg-indigo-600"></div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Primary KPIs</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {useCase.kpis?.map(kpi => (
                  <span key={kpi} className="border border-slate-300 px-4 py-2 text-[10px] font-black uppercase text-slate-600 shadow-geometric-sm">
                    {kpi}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Scoring Column */}
        <aside className="w-full md:w-96 bg-slate-50 p-10 md:p-14 flex flex-col shrink-0">
          <h3 className="mb-10 font-black uppercase tracking-tighter text-slate-900 border-b-2 border-slate-900 pb-2">Catalog Assessment</h3>
          
          <div className="space-y-8 flex-1">
            {useCase.scores ? (
              <>
                <ScoreMetric label="Reach" value={useCase.scores.reach} />
                <ScoreMetric label="Impact" value={useCase.scores.impact} />
                <ScoreMetric label="Feasibility" value={useCase.scores.feasibility} />
                
                <div className="p-8 bg-indigo-900 text-white mt-10 shadow-geometric relative">
                  <div className="absolute top-0 right-0 p-3 opacity-10">
                    <ShieldCheck size={48} />
                  </div>
                  <p className="text-[10px] uppercase font-black text-indigo-300 tracking-widest mb-2">Final Evaluation</p>
                  <h4 className="text-3xl font-black uppercase mb-3 italic tracking-tighter">
                    {useCase.recommendation === 'Pursue' ? 'PURSUE NOW' :
                     useCase.recommendation === 'Pilot' ? 'PILOT FIRST' :
                     useCase.recommendation === 'Refine' ? 'REFINE SCOPE' : 'PARKED'}
                  </h4>
                  <p className="text-[10px] font-bold leading-relaxed opacity-70 uppercase tracking-tight">
                    Strategic alignment score verified for {useCase.department} roadmap integration.
                  </p>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-slate-300 bg-white">
                <Cpu size={40} className="mb-4 text-slate-200" />
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Awaiting assessment</p>
              </div>
            )}
          </div>

          <div className="mt-12 space-y-4 pt-10 border-t border-slate-200">
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 bg-slate-300"></div>
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-tight">System: AI-CAT-902</p>
            </div>
            <div className="flex items-center gap-3">
               <div className="h-4 w-4 bg-slate-300"></div>
               <p className="text-[10px] font-bold uppercase text-slate-400 tracking-tight">Owner: {useCase.submittedBy?.split('@')[0] || 'System'}</p>
            </div>
          </div>
        </aside>
      </motion.div>
    </motion.div>
  );
}

function ScoreMetric({ label, value }: { label: string, value: number }) {
  const percentage = (value / 10) * 100;
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
        <span className="text-lg font-black text-slate-900 tracking-tighter italic leading-none">{value}<span className="text-xs opacity-30 italic">/10</span></span>
      </div>
      <div className="h-2 w-full bg-slate-200 relative">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="h-full bg-indigo-600"
        />
      </div>
    </div>
  );
}
