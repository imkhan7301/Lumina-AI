
import React, { useState, useEffect } from 'react';
import { Email, SpamAnalysis } from '../types';
import { classifyEmailsForSpam } from '../services/geminiService';

interface SpamShieldProps {
  emails: Email[];
  onPurge: (ids: string[]) => void;
}

const SpamShield: React.FC<SpamShieldProps> = ({ emails, onPurge }) => {
  const [analysis, setAnalysis] = useState<Record<string, SpamAnalysis>>({});
  const [isScanning, setIsScanning] = useState(false);
  const [activeTab, setActiveTab] = useState<'high-risk' | 'graymail'>('high-risk');

  const startScan = async () => {
    setIsScanning(true);
    try {
      const results = await classifyEmailsForSpam(emails);
      setAnalysis(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsScanning(false);
    }
  };

  useEffect(() => {
    if (Object.keys(analysis).length === 0 && emails.length > 0) {
      startScan();
    }
  }, [emails]);

  const flaggedEmails = emails.filter(e => analysis[e.id]?.isSpam);
  const highRisk = flaggedEmails.filter(e => analysis[e.id]?.category === 'malicious');
  const graymail = flaggedEmails.filter(e => ['marketing', 'newsletter'].includes(analysis[e.id]?.category));

  const currentList = activeTab === 'high-risk' ? highRisk : graymail;

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-200">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">AI Spam Shield</h1>
          </div>
          <p className="text-slate-500">Semantic protection against malicious actors and attention-draining marketing.</p>
        </div>
        
        <div className="flex space-x-3">
          <button 
            onClick={startScan}
            disabled={isScanning}
            className="px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center space-x-2"
          >
            <svg className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            <span>{isScanning ? 'Analyzing Intent...' : 'Re-scan Inbox'}</span>
          </button>
          <button 
            onClick={() => onPurge(flaggedEmails.map(e => e.id))}
            className="px-6 py-3 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200 flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            <span>Purge All Junk</span>
          </button>
        </div>
      </header>

      {/* Stats Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Protection Level</p>
          <p className="text-4xl font-black mb-4">Ultimate</p>
          <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 w-[94%]"></div>
          </div>
          <p className="text-[10px] text-green-400 font-bold mt-2 uppercase tracking-widest">Scanning 24/7 with Gemini 3</p>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl"></div>
        </div>
        
        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Threats Detected</p>
          <p className="text-4xl font-black text-red-600">{highRisk.length}</p>
          <p className="text-xs text-slate-400 mt-2">Critical security risks found in last scan</p>
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Graymail identified</p>
          <p className="text-4xl font-black text-indigo-600">{graymail.length}</p>
          <p className="text-xs text-slate-400 mt-2">Newsletters and marketing to clean up</p>
        </div>
      </div>

      {/* Selection Tabs */}
      <div className="bg-slate-100 p-1.5 rounded-2xl flex w-fit">
        <button 
          onClick={() => setActiveTab('high-risk')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'high-risk' ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          High-Risk Threats
        </button>
        <button 
          onClick={() => setActiveTab('graymail')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'graymail' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Graymail & Marketing
        </button>
      </div>

      {/* Main List */}
      <div className="space-y-4">
        {isScanning ? (
          <div className="p-12 text-center bg-white rounded-[3rem] border border-slate-100">
            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-indigo-500 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            </div>
            <p className="text-slate-600 font-bold">Deep Intent Analysis in progress...</p>
            <p className="text-sm text-slate-400 mt-1">Lumina is checking for semantic patterns of deception.</p>
          </div>
        ) : currentList.length > 0 ? (
          currentList.map(email => (
            <div key={email.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm group hover:border-red-200 transition-all flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="font-bold text-slate-900">{email.sender}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    analysis[email.id]?.category === 'malicious' ? 'bg-red-100 text-red-600' : 'bg-indigo-100 text-indigo-600'
                  }`}>
                    {analysis[email.id]?.category}
                  </span>
                </div>
                <h3 className="font-bold text-slate-700 mb-2">{email.subject}</h3>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 relative">
                  <div className="absolute -top-2 left-4 px-2 bg-slate-50 text-[9px] font-bold text-indigo-500 uppercase tracking-widest">Lumina Shield Note</div>
                  <p className="text-sm text-slate-600 italic">"{analysis[email.id]?.reason}"</p>
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-2">
                <button 
                  onClick={() => onPurge([email.id])}
                  className="px-5 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-red-600 transition-colors"
                >
                  Confirm Delete
                </button>
                <button className="px-5 py-2.5 bg-slate-100 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-200 transition-colors">
                  Whitelist Sender
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-20 text-center bg-white rounded-[3rem] border border-slate-100">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-slate-800 font-bold text-xl">Inbox Sanitized</p>
            <p className="text-slate-500 mt-1">No {activeTab === 'high-risk' ? 'threats' : 'low-value items'} detected in current scan.</p>
          </div>
        )}
      </div>

      <section className="bg-indigo-50 rounded-[3rem] p-10 border border-indigo-100">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center shrink-0 shadow-sm">
            <svg className="w-10 h-10 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-indigo-900 mb-2">Smart Unsubscribe Assistant</h2>
            <p className="text-indigo-700/70 mb-6">I've noticed 14 newsletters in your inbox that you haven't opened in over 2 months. Would you like me to unsubscribe from them for you?</p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-white rounded-xl text-xs font-bold text-indigo-600 shadow-sm">The Daily Digest</span>
              <span className="px-4 py-2 bg-white rounded-xl text-xs font-bold text-indigo-600 shadow-sm">Weekly Promo Hub</span>
              <span className="px-4 py-2 bg-white rounded-xl text-xs font-bold text-indigo-600 shadow-sm">+12 others</span>
              <button className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all shadow-md ml-auto">Clean Subscriptions</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SpamShield;
