
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import EmailView from './components/EmailView';
import TeamsView from './components/TeamsView';
import DeveloperHub from './components/DeveloperHub';
import IntegrationsView from './components/IntegrationsView';
import InsightsView from './components/InsightsView';
import SpamShield from './components/SpamShield';
import LivePulse from './components/LivePulse';
import { ViewType, Email, CalendarEvent, Task, Account } from './types';
import { MOCK_EMAILS, MOCK_EVENTS, MOCK_TASKS, MOCK_ACCOUNTS } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [accounts] = useState<Account[]>(MOCK_ACCOUNTS);
  const [emails, setEmails] = useState<Email[]>(MOCK_EMAILS);
  const [events, setEvents] = useState<CalendarEvent[]>(MOCK_EVENTS);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);

  const handlePurgeEmails = (ids: string[]) => {
    setEmails(prev => prev.filter(e => !ids.includes(e.id)));
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard emails={emails} events={events} tasks={tasks} />;
      case 'email':
        return <EmailView emails={emails} accounts={accounts} />;
      case 'teams':
        return <TeamsView />;
      case 'developer':
        return <DeveloperHub />;
      case 'spam-shield':
        return <SpamShield emails={emails} onPurge={handlePurgeEmails} />;
      case 'calendar':
        return (
          <div className="flex items-center justify-center h-full text-slate-400 flex-col space-y-4">
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-inner border border-slate-100">
              <svg className="w-10 h-10 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
            <p className="text-xl font-black text-slate-900">Nexus Timeline</p>
            <p className="text-sm font-medium text-slate-400">Syncing GitHub releases, Teams meetings, and Inbox events...</p>
          </div>
        );
      case 'integrations':
        return <IntegrationsView />;
      case 'insights':
        return <InsightsView />;
      case 'settings':
        return (
          <div className="p-16 max-w-3xl mx-auto space-y-12">
            <header>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">System Node</h2>
              <p className="text-slate-500 mt-2 font-medium">Configure Lumina's behavioral parameters.</p>
            </header>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-8 bg-white rounded-[2.5rem] shadow-sm border border-slate-100">
                <div>
                  <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-1">Hybrid Knowledge Graph</h4>
                  <p className="text-sm text-slate-500 font-medium">Allow Gemini to link GitHub activity with Teams discussions.</p>
                </div>
                <div className="w-14 h-8 bg-indigo-600 rounded-full flex items-center justify-end px-1.5 shadow-inner cursor-pointer">
                  <div className="w-5 h-5 bg-white rounded-full shadow-md"></div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard emails={emails} events={events} tasks={tasks} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-900 overflow-hidden font-sans">
      <Sidebar activeView={activeView} setActiveView={setActiveView} accounts={accounts} />
      <main className="flex-1 h-screen bg-slate-50 rounded-tl-[4rem] overflow-hidden flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.5)] border-t border-l border-white/10 relative">
        <header className="px-12 py-10 flex justify-between items-center bg-white/60 backdrop-blur-xl shrink-0 border-b border-slate-100 relative z-20">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Search across Teams, GitHub, Vercel, and Inbox..." 
              className="w-[35rem] pl-14 pr-6 py-4.5 bg-slate-100 border-none rounded-[1.5rem] focus:ring-4 focus:ring-indigo-500/5 focus:bg-white outline-none shadow-sm text-sm font-medium transition-all"
            />
            <svg className="w-5 h-5 text-slate-400 absolute left-5 top-4.5 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <div className="absolute right-4 top-4 px-2 py-1 bg-white rounded-lg text-[10px] font-black text-slate-400 border border-slate-200 shadow-xs uppercase tracking-tighter">CMD + K</div>
          </div>
          <div className="flex items-center space-x-8">
            <div className="flex items-center -space-x-3">
              {accounts.map(acc => (
                <div key={acc.id} className="w-10 h-10 rounded-full border-4 border-white overflow-hidden shadow-md hover:-translate-y-1 transition-transform cursor-pointer bg-slate-200 flex items-center justify-center">
                   {acc.provider === 'github' ? (
                      <svg className="w-5 h-5 text-slate-900" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    ) : (
                      <img src={acc.avatar} alt={acc.email} className="w-full h-full object-cover" />
                    )}
                </div>
              ))}
            </div>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center space-x-4 group cursor-pointer">
              <div className="flex flex-col items-end">
                <span className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors">Vibecoder Alex</span>
                <span className="text-[10px] text-indigo-500 font-bold uppercase tracking-widest italic">Full Stack Bridge</span>
              </div>
              <img 
                src="https://picsum.photos/seed/rivera/100/100" 
                alt="Profile" 
                className="w-12 h-12 rounded-[1.25rem] shadow-lg border-2 border-white group-hover:scale-105 transition-transform"
              />
            </div>
          </div>
        </header>
        
        <LivePulse />

        <div className="flex-1 overflow-y-auto bg-slate-50 scrollbar-hide">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
