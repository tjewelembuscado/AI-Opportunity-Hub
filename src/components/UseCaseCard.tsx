import React from 'react';
import { UseCase } from '../types';
import { ArrowRight, BarChart3, Clock, Layout } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface UseCaseCardProps {
  useCase: UseCase;
  onClick: (useCase: UseCase) => void;
  key?: React.Key;
}

export default function UseCaseCard({ useCase, onClick }: UseCaseCardProps) {
  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'Low': return 'text-emerald-700 bg-emerald-50 border-emerald-100';
      case 'Medium': return 'text-amber-700 bg-amber-50 border-amber-100';
      case 'High': return 'text-rose-700 bg-rose-50 border-rose-100';
      default: return 'text-slate-700 bg-slate-50 border-slate-100';
    }
  };

  const getRecommendationColor = (recommendation?: string) => {
    switch (recommendation) {
      case 'Pursue': return 'text-indigo-700 bg-indigo-50';
      case 'Pilot': return 'text-blue-700 bg-blue-50';
      case 'Refine': return 'text-amber-700 bg-amber-50';
      case 'Park': return 'text-slate-700 bg-slate-50';
      default: return 'text-slate-500 bg-slate-50';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      onClick={() => onClick(useCase)}
      className="group relative cursor-pointer border border-slate-300 bg-white p-6 shadow-sm transition-all hover:shadow-geometric hover:border-slate-400"
    >
      <div className="absolute top-0 right-0 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest italic">
        {useCase.department}
      </div>

      <div className="mb-6 flex items-start justify-between">
        <span className={cn(
          "text-[10px] font-black uppercase tracking-tighter border-b-2",
          useCase.complexity === 'Low' ? "text-emerald-600 border-emerald-600" :
          useCase.complexity === 'Medium' ? "text-amber-600 border-amber-600" : "text-rose-600 border-rose-600"
        )}>
          {useCase.complexity} COMPLEXITY
        </span>
      </div>

      <h3 className="mb-3 text-xl font-black leading-none tracking-tighter uppercase italic text-slate-900 group-hover:text-indigo-600 transition-colors">
        {useCase.title}
      </h3>
      
      <p className="mb-6 line-clamp-3 text-sm font-medium leading-relaxed text-slate-500">
        {useCase.description}
      </p>

      <div className="mt-auto flex items-center justify-between pt-5 border-t border-slate-100">
        <div className="flex gap-4">
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Impact</p>
            <p className="font-black text-slate-900">{useCase.scores?.impact || '-'}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Feasibility</p>
            <p className="font-black text-slate-900">{useCase.scores?.feasibility || '-'}</p>
          </div>
        </div>
        
        {useCase.recommendation && (
          <span className={cn(
            "text-xs font-black uppercase tracking-tighter border-b-2",
            useCase.recommendation === 'Pursue' ? "text-emerald-600 border-emerald-600" :
            useCase.recommendation === 'Pilot' ? "text-blue-600 border-blue-600" :
            useCase.recommendation === 'Refine' ? "text-amber-600 border-amber-600" : "text-slate-400 border-slate-300"
          )}>
            {useCase.recommendation === 'Pursue' ? 'PURSUE NOW' :
             useCase.recommendation === 'Pilot' ? 'PILOT READY' :
             useCase.recommendation === 'Refine' ? 'REFINE SCOPE' : 'PARKED'}
          </span>
        )}
      </div>
    </motion.div>
  );
}
