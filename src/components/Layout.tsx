import React from 'react';
import { LogOut, LayoutGrid, PlusCircle, Lightbulb } from 'lucide-react';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup, signOut } from 'firebase/auth';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  currentView: string;
  setView: (view: string) => void;
}

export default function Layout({ children, user, currentView, setView }: LayoutProps) {
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  const handleLogout = () => signOut(auth);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <header className="h-16 bg-white border-b border-slate-300 flex items-center justify-between px-4 sm:px-8 shrink-0 sticky top-0 z-50">
        <div 
          className="flex cursor-pointer items-center gap-3 transition-opacity hover:opacity-80"
          onClick={() => setView('dashboard')}
        >
          <div className="w-8 h-8 bg-indigo-600 rotate-45 flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white -rotate-45"></div>
          </div>
          <h1 className="text-xl font-bold tracking-tight uppercase">
            AI Opportunity Hub <span className="text-slate-400 font-light ml-2 hidden sm:inline">V1.0</span>
          </h1>
        </div>

        <nav className="hidden items-center gap-4 md:flex">
          <button
            onClick={() => setView('dashboard')}
            className={cn(
              "px-4 py-2 border text-sm font-bold uppercase transition-colors tracking-tight",
              currentView === 'dashboard' ? "bg-indigo-50 border-indigo-200 text-indigo-700" : "bg-white border-slate-300 text-slate-600 hover:bg-slate-50"
            )}
          >
            Catalog
          </button>
          {user && (
            <button
              onClick={() => setView('add-idea')}
              className={cn(
                "px-6 py-2 bg-indigo-600 text-white text-sm font-bold uppercase tracking-widest shadow-geometric transition-all hover:-translate-y-0.5 active:translate-y-0",
                currentView === 'add-idea' ? "bg-indigo-700" : ""
              )}
            >
              + Add Idea
            </button>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden text-right lg:block">
                <p className="text-[10px] font-bold uppercase text-slate-400">Contributor</p>
                <p className="text-sm font-bold tracking-tight">{user.displayName}</p>
              </div>
              <img src={user.photoURL} alt={user.displayName} className="h-8 w-8 border border-slate-300 bg-slate-100" />
              <button
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-slate-900 border border-transparent hover:border-slate-300 transition-all"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="px-6 py-2 border-2 border-slate-900 text-sm font-bold uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all active:scale-95"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {children}
      </div>
      
      <footer className="border-t border-slate-300 bg-white py-4 shrink-0">
        <div className="mx-auto max-w-7xl px-4 text-center text-[10px] font-bold uppercase tracking-widest text-slate-400 sm:px-6 lg:px-8">
          &copy; 2026 AI Opportunity Hub // Systematic Enterprise Intelligence Catalog
        </div>
      </footer>
    </div>
  );
}
