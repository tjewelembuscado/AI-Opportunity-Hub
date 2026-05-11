/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AddIdeaForm from './components/AddIdeaForm';
import UseCaseDetails from './components/UseCaseDetails';
import { UseCase } from './types';
import { AnimatePresence, motion } from 'motion/react';
import { Lightbulb, ArrowRight, Sparkles } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('dashboard'); // 'dashboard' | 'add-idea'
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-200"
        >
          <Lightbulb size={32} />
        </motion.div>
      </div>
    );
  }

  return (
    <Layout user={user} currentView={view} setView={setView}>
      <AnimatePresence mode="wait">
        {view === 'dashboard' ? (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <Dashboard onSelectUseCase={setSelectedUseCase} />
          </motion.div>
        ) : (
          <motion.div
            key="add-idea"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <AddIdeaForm user={user} onSuccess={() => setView('dashboard')} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedUseCase && (
          <UseCaseDetails 
            useCase={selectedUseCase} 
            onClose={() => setSelectedUseCase(null)} 
          />
        )}
      </AnimatePresence>

      {!user && view === 'add-idea' && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-md">
           <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
              <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                <Sparkles size={32} />
              </div>
              <h2 className="mb-2 text-xl font-bold text-slate-900">Sign in Needed</h2>
              <p className="mb-6 text-slate-600 font-medium">Please sign in with Google to contribute and score new AI ideas.</p>
              <button
                onClick={() => setView('dashboard')}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 font-bold text-white transition-all hover:bg-slate-800"
              >
                Back to Dashboard <ArrowRight size={18} />
              </button>
           </div>
        </div>
      )}
    </Layout>
  );
}
