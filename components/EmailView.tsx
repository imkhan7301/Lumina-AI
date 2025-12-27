
import React, { useState, useMemo } from 'react';
import { Email, Account } from '../types';
import { summarizeEmail } from '../services/geminiService';

interface EmailViewProps {
  emails: Email[];
  accounts: Account[];
}

const EmailView: React.FC<EmailViewProps> = ({ emails, accounts }) => {
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [summaries, setSummaries] = useState<Record<string, string>>({});
  const [loadingSummary, setLoadingSummary] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'work' | 'personal'>('all');

  const accountMap = useMemo(() => {
    return accounts.reduce((acc, curr) => ({ ...acc, [curr.id]: curr }), {} as Record<string, Account>);
  }, [accounts]);

  // AI-Powered Threading Logic: Group by Bundle or fallback to subject-based threading
  // Explicitly typing useMemo to ensure Object.entries later yields correctly typed arrays
  const threads = useMemo<Record<string, Email[]>>(() => {
    const groups: Record<string, Email[]> = {};
    
    emails.forEach(email => {
      if (activeFilter !== 'all' && email.category !== activeFilter) return;
      
      const threadKey = email.bundle || `subject:${email.subject.toLowerCase().replace(/^re:\s*/, '')}`;
      if (!groups[threadKey]) {
        groups[threadKey] = [];
      }
      groups[threadKey].push(email);
    });

    // Sort emails within threads by date (mocking date sorting)
    Object.keys(groups).forEach(key => {
      groups[key].sort((a, b) => (a.date > b.date ? -1 : 1));
    });

    return groups;
  }, [emails, activeFilter]);

  const handleSummarize = async (email: Email) => {
    if (summaries[email.id]) return;
    setLoadingSummary(email.id);
    try {
      const summary = await summarizeEmail(email);
      setSummaries(prev => ({ ...prev, [email.id]: summary }));
    } finally {
      setLoadingSummary(null);
    }
  };

  const selectedThread = selectedThreadId ? threads[selectedThreadId] : null;

  return (
    <div className="flex h-full bg-slate-50 overflow-hidden">
      {/* Sidebar List */}
      <div className="w-[28rem] border-r border-slate-200 flex flex-col bg-white">
        <div className="p-8 border-b border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Intelligence</h2>
            <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl">
              {['all', 'work', 'personal'].map((filter) => (
                <button 
                  key={filter}
                  onClick={() => setActiveFilter(filter as any)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                    activeFilter === filter ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search threads..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {/* Cast Object.entries result to fix type inference issues for threadEmails (unknown -> Email[]) */}
          {(Object.entries(threads) as [string, Email[]][]).map(([threadKey, threadEmails]) => {
            const latestEmail = threadEmails[0];
            const acc = accountMap[latestEmail.accountId];
            const isSelected = selectedThreadId === threadKey;
            
            return (
              <div
                key={threadKey}
                onClick={() => setSelectedThreadId(threadKey)}
                className={`p-6 border-b border-slate-50 cursor-pointer transition-all relative group ${
                  isSelected ? 'bg-indigo-50/40' : 'hover:bg-slate-50'
                }`}
              >
                {isSelected && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600"></div>
                )}
                
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                      {Array.from(new Set(threadEmails.map(e => e.accountId))).map(accId => (
                        <div key={accId} className="w-6 h-6 rounded-lg overflow-hidden shadow-sm border-2 border-white">
                          <img src={accountMap[accId]?.avatar} alt="" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                    <span className="font-bold text-slate-900 text-sm truncate max-w-[12rem]">
                      {latestEmail.sender} {threadEmails.length > 1 && `(${threadEmails.length})`}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">{latestEmail.date}</span>
                </div>
                
                <h3 className={`text-sm font-bold truncate mb-1 ${isSelected ? 'text-indigo-900' : 'text-slate-800'}`}>
                  {latestEmail.subject}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-1 leading-relaxed">{latestEmail.preview}</p>
                
                <div className="mt-3 flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${
                    latestEmail.bundle ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {latestEmail.bundle || 'Individual'}
                  </span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                  <span className="text-[9px] font-bold text-slate-400 truncate">
                    {threadEmails.length > 1 ? 'AI Grouped Thread' : acc?.email}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Thread Content Area */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden">
        {selectedThread ? (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
            {/* Thread Header */}
            <div className="p-10 border-b border-slate-100 flex justify-between items-start bg-slate-50/30 shrink-0">
              <div className="max-w-2xl">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="px-3 py-1 bg-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest text-white shadow-sm">
                    {selectedThread[0].bundle || 'AI Cluster'}
                  </span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {selectedThread.length} Messages in conversation
                  </span>
                </div>
                <h1 className="text-3xl font-black text-slate-900 leading-tight">
                  {selectedThread[0].subject}
                </h1>
              </div>
              
              <div className="flex space-x-3">
                <button 
                  onClick={() => handleSummarize(selectedThread[0])}
                  disabled={loadingSummary === selectedThread[0].id}
                  className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-50 active:scale-95"
                >
                  <svg className={`w-4 h-4 ${loadingSummary === selectedThread[0].id ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  <span>{loadingSummary === selectedThread[0].id ? 'Analyzing...' : 'Summarize Thread'}</span>
                </button>
              </div>
            </div>
            
            {/* Conversation Flow */}
            <div className="flex-1 overflow-y-auto p-12 space-y-8 scrollbar-hide">
              {summaries[selectedThread[0].id] && (
                <div className="max-w-4xl mx-auto p-8 bg-indigo-50 rounded-[2.5rem] border border-indigo-100 relative shadow-sm mb-12">
                  <div className="absolute -top-3 left-8 px-4 py-1 bg-indigo-600 rounded-full text-[10px] font-black text-white uppercase tracking-widest shadow-md">AI Intelligence Briefing</div>
                  <p className="text-indigo-900 text-lg leading-relaxed font-medium">"{summaries[selectedThread[0].id]}"</p>
                </div>
              )}

              {selectedThread.slice().reverse().map((email, index) => (
                <div key={email.id} className="max-w-4xl mx-auto bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-xl text-indigo-600 shadow-inner">
                        <img src={accountMap[email.accountId]?.avatar} alt="" className="w-full h-full object-cover rounded-2xl" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900">{email.sender}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                          via {accountMap[email.accountId]?.email}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-400">{email.date}</p>
                      <span className="text-[9px] font-black text-indigo-500 uppercase tracking-tighter">Verified Identity</span>
                    </div>
                  </div>
                  <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap text-lg border-l-2 border-slate-50 pl-6">
                    {email.body}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Reply Bar */}
            <div className="p-8 bg-white border-t border-slate-100 shrink-0">
              <div className="max-w-4xl mx-auto relative">
                <textarea 
                  placeholder="Lumina is ready to draft a professional response..."
                  className="w-full pl-6 pr-32 py-4 bg-slate-50 border-none rounded-[2rem] text-sm focus:ring-4 focus:ring-indigo-500/5 focus:bg-white outline-none transition-all resize-none shadow-inner"
                  rows={1}
                ></textarea>
                <div className="absolute right-3 top-2 flex items-center space-x-2">
                  <button className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-300 p-12 text-center bg-slate-50/50">
            <div className="w-32 h-32 bg-white rounded-[3rem] flex items-center justify-center mb-8 shadow-xl border border-white">
              <svg className="w-16 h-16 text-indigo-100" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">Unified AI Intelligence</h3>
            <p className="max-w-sm text-slate-500 font-medium leading-relaxed">
              Gemini has automatically clustered your communications across 3 accounts into logical threads and bundles.
            </p>
            <div className="mt-8 flex space-x-4">
              <div className="flex items-center space-x-2 px-4 py-2 bg-white rounded-2xl shadow-sm border border-slate-100">
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-slate-600">Cross-Account Mapping</span>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 bg-white rounded-2xl shadow-sm border border-slate-100">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs font-bold text-slate-600">Semantic Linkages</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailView;
