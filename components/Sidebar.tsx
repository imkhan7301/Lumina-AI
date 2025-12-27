
import React, { useState } from 'react';
import { ViewType, Account, Persona } from '../types';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  accounts: Account[];
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, accounts }) => {
  const [persona, setPersona] = useState<Persona>('work');

  const navItems = [
    { id: 'dashboard' as ViewType, label: 'Nexus Omni', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
    )},
    { id: 'teams' as ViewType, label: 'Teams Sync', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M21 7.25c0-.69-.56-1.25-1.25-1.25H4.25c-.69 0-1.25.56-1.25 1.25v9.5c0 .69.56 1.25 1.25 1.25h15.5c.69 0 1.25-.56 1.25-1.25v-9.5z" /></svg>
    )},
    { id: 'developer' as ViewType, label: 'Vibe Developer', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
    )},
    { id: 'email' as ViewType, label: 'Unified Inbox', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
    )},
    { id: 'calendar' as ViewType, label: 'Timeline', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
    )},
  ];

  const brandColor = persona === 'work' ? '#6264A7' : '#22c55e';

  return (
    <div className="w-64 bg-slate-900 h-screen flex flex-col text-slate-300 shrink-0 border-r border-white/5 transition-colors duration-500">
      <div className="p-8 flex items-center space-x-3 text-white">
        <div 
          className="w-10 h-10 rounded-[1rem] flex items-center justify-center font-black text-xl shadow-lg transition-all duration-500"
          style={{ backgroundColor: brandColor }}
        >
          L
        </div>
        <div>
          <h1 className="text-lg font-black tracking-tight leading-none uppercase">Lumina</h1>
          <span className="text-[10px] font-bold tracking-widest uppercase italic transition-colors duration-500" style={{ color: brandColor }}>
            {persona === 'work' ? 'Professional' : 'Developer'}
          </span>
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="bg-white/5 p-1 rounded-2xl flex items-center border border-white/5">
          <button 
            onClick={() => setPersona('work')}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${persona === 'work' ? 'bg-[#6264A7] text-white shadow-lg' : 'text-slate-500'}`}
          >
            Work
          </button>
          <button 
            onClick={() => setPersona('vibe')}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${persona === 'vibe' ? 'bg-green-600 text-white shadow-lg' : 'text-slate-500'}`}
          >
            Vibe
          </button>
        </div>
      </div>
      
      <nav className="flex-1 mt-4 px-4 space-y-1.5 overflow-y-auto scrollbar-hide">
        <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Nexus Navigation</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
              activeView === item.id 
                ? 'bg-white/10 text-white shadow-sm backdrop-blur-md border border-white/10' 
                : 'hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className={`${activeView === item.id ? 'transition-colors duration-500' : 'text-slate-400'}`} style={activeView === item.id ? { color: brandColor } : {}}>
              {item.icon}
            </span>
            <span className="font-semibold text-sm">{item.label}</span>
          </button>
        ))}

        <div className="mt-8">
          <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Hybrid Nodes</p>
          <div className="space-y-2">
            {accounts.map(account => (
              <div key={account.id} className="flex items-center justify-between px-4 py-2 hover:bg-white/5 rounded-xl group transition-colors cursor-pointer">
                <div className="flex items-center space-x-3 truncate">
                  <div className="w-6 h-6 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-slate-800 flex items-center justify-center">
                    {account.provider === 'github' ? (
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    ) : (
                      <img src={account.avatar} className="w-full h-full object-cover" alt="" />
                    )}
                  </div>
                  <span className="text-xs font-medium text-slate-400 group-hover:text-slate-200 truncate">{account.email}</span>
                </div>
                {account.provider === 'microsoft' && (
                  <div className="w-2 h-2 bg-green-500 rounded-full shadow-sm shadow-green-400/50"></div>
                )}
                {account.provider === 'github' && (
                  <div className="w-2 h-2 bg-indigo-500 rounded-full shadow-sm shadow-indigo-400/50"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>

      <div className="p-6 m-4 rounded-3xl border transition-all duration-500" style={{ backgroundColor: `${brandColor}1A`, borderColor: `${brandColor}1A` }}>
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center transition-colors duration-500" style={{ backgroundColor: brandColor }}>
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <span className="text-xs font-black text-white uppercase">Neural Engine</span>
        </div>
        <p className="text-[10px] leading-relaxed font-bold transition-colors duration-500" style={{ color: brandColor }}>
          Gemini: Analyzing GitHub commits for potential Teams updates.
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
