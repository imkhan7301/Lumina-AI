
import React, { useState, useEffect } from 'react';
import { Provider } from '../types';

const INITIAL_PROVIDERS: Provider[] = [
  { id: 'google', name: 'Google Workspace', type: 'all', status: 'connected', lastSync: '2 mins ago', icon: 'G', brandColor: '#4285F4' },
  { id: 'microsoft', name: 'Outlook / Office 365', type: 'all', status: 'disconnected', icon: 'O', brandColor: '#0078D4' },
  { id: 'apple', name: 'iCloud / Apple Mail', type: 'email', status: 'disconnected', icon: '', brandColor: '#000000' },
  { id: 'slack', name: 'Slack', type: 'task', status: 'disconnected', icon: 'S', brandColor: '#4A154B' },
  { id: 'notion', name: 'Notion', type: 'task', status: 'connected', lastSync: '10 mins ago', icon: 'N', brandColor: '#000000' },
];

const SYNC_STEPS = [
  'Redirecting to provider...',
  'Authenticating...',
  'Granting permissions...',
  'Fetching emails & events...',
  'Applying AI intelligence...',
  'Finalizing sync...'
];

const IntegrationsView: React.FC = () => {
  const [providers, setProviders] = useState<Provider[]>(INITIAL_PROVIDERS);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [syncStepIndex, setSyncStepIndex] = useState(0);
  const [confirmDisconnectId, setConfirmDisconnectId] = useState<string | null>(null);

  // Simulated sync progress
  useEffect(() => {
    let interval: number | undefined;
    if (syncingId) {
      setSyncStepIndex(0);
      interval = window.setInterval(() => {
        setSyncStepIndex((prev) => {
          if (prev >= SYNC_STEPS.length - 1) {
            clearInterval(interval);
            completeProcess(syncingId);
            return prev;
          }
          return prev + 1;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [syncingId]);

  const completeProcess = (id: string) => {
    setProviders(prev => prev.map(p => {
      if (p.id === id) {
        const isCurrentlyConnected = p.status === 'connected';
        return {
          ...p,
          status: isCurrentlyConnected ? 'disconnected' : 'connected',
          lastSync: isCurrentlyConnected ? undefined : 'Just now'
        };
      }
      return p;
    }));
    setSyncingId(null);
  };

  const handleConnect = (id: string) => {
    setSyncingId(id);
    setProviders(prev => prev.map(p => p.id === id ? { ...p, status: 'syncing' } : p));
  };

  const handleDisconnectRequest = (id: string) => {
    setConfirmDisconnectId(id);
  };

  const confirmDisconnect = () => {
    if (confirmDisconnectId) {
      handleConnect(confirmDisconnectId);
      setConfirmDisconnectId(null);
    }
  };

  const cancelDisconnect = () => {
    setConfirmDisconnectId(null);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 relative">
      {/* Confirmation Modal */}
      {confirmDisconnectId && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-200">
            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Disconnect Account?</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              Lumina will no longer be able to sync your emails, calendar events, or provide cross-account intelligence for this provider.
            </p>
            <div className="flex space-x-3">
              <button 
                onClick={cancelDisconnect}
                className="flex-1 py-3 px-4 rounded-xl text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Keep it
              </button>
              <button 
                onClick={confirmDisconnect}
                className="flex-1 py-3 px-4 rounded-xl text-sm font-bold text-white bg-red-500 hover:bg-red-600 transition-colors shadow-lg shadow-red-200"
              >
                Disconnect
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Integrations</h1>
          <p className="text-slate-500 mt-2">Manage your data sources and boost Lumina's proactive intelligence.</p>
        </div>
        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl flex items-center space-x-3 max-w-md shadow-sm">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center shrink-0 shadow-md shadow-indigo-200">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <p className="text-xs text-indigo-900 font-medium leading-relaxed">
            <span className="font-bold">AI Insight:</span> Multi-account sync allows me to detect travel confirmations in Gmail and automatically block time in your Outlook calendar.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {providers.map((provider) => {
          const isSyncing = syncingId === provider.id;
          
          return (
            <div key={provider.id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="flex justify-between items-start mb-6">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                  style={{ backgroundColor: provider.brandColor }}
                >
                  {provider.icon}
                </div>
                <div className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  provider.status === 'connected' ? 'bg-green-100 text-green-700' : 
                  provider.status === 'syncing' ? 'bg-indigo-100 text-indigo-700 animate-pulse' :
                  'bg-slate-100 text-slate-500'
                }`}>
                  {provider.status}
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-slate-900">{provider.name}</h3>
              <p className="text-sm text-slate-500 mt-1 mb-6">
                {provider.type === 'all' ? 'Emails, Calendar, & Contacts' : 
                 provider.type === 'email' ? 'Email & Contacts only' : 'Tasks & Workspaces'}
              </p>

              {isSyncing ? (
                <div className="space-y-3 mb-6">
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-600 transition-all duration-500 ease-out" 
                      style={{ width: `${((syncStepIndex + 1) / SYNC_STEPS.length) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest text-center animate-pulse">
                    {SYNC_STEPS[syncStepIndex]}
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-xs text-slate-400 font-medium">
                    {provider.status === 'connected' ? `Synced ${provider.lastSync}` : 'Offline'}
                  </span>
                  <button
                    onClick={() => provider.status === 'connected' ? handleDisconnectRequest(provider.id) : handleConnect(provider.id)}
                    disabled={!!syncingId}
                    className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      provider.status === 'connected' 
                      ? 'text-slate-400 hover:text-red-500 hover:bg-red-50' 
                      : 'bg-slate-900 text-white hover:bg-indigo-600 shadow-lg shadow-slate-200 hover:shadow-indigo-200'
                    } disabled:opacity-20`}
                  >
                    {provider.status === 'connected' ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
        
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] p-6 flex flex-col items-center justify-center text-center group hover:border-indigo-300 hover:bg-indigo-50/30 transition-all duration-300 cursor-pointer">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-slate-400 mb-4 shadow-sm group-hover:text-indigo-500 group-hover:scale-110 transition-all duration-300">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          </div>
          <h3 className="font-bold text-slate-800">Custom Provider</h3>
          <p className="text-xs text-slate-500 mt-1">Connect via IMAP/SMTP</p>
        </div>
      </div>

      <section className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
        {/* Background mesh gradient effect */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold mb-6 tracking-tight">One Intelligence, Many Sources.</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Lumina becomes more powerful with every account you connect. By securely analyzing your digital footprint, Gemini can predict conflicts, automate responses, and organize your life with zero effort.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-indigo-500/20 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-indigo-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Unified Timeline</h4>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">Every appointment, deadline, and task in one place.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-indigo-500/20 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-indigo-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Cross-Reference</h4>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">Gemini finds documents in Notion referenced in your Emails.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10 w-full lg:w-96 shadow-xl">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full shadow-lg shadow-indigo-500/50"></div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Privacy First</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed italic mb-4">
              "Your data is never used to train global models. We use end-to-end encryption for all synced metadata."
            </p>
            <div className="h-px w-full bg-white/10 mb-4"></div>
            <p className="text-[10px] text-slate-500 leading-relaxed uppercase font-bold tracking-wider">
              Secure Sandbox Environment • SOC2 Compliant
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IntegrationsView;
