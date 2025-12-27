
import React, { useState, useEffect } from 'react';
import { searchOfficeTrends } from '../services/geminiService';

const InsightsView: React.FC = () => {
  const [trends, setTrends] = useState<string>('');
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      setLoading(true);
      try {
        const result = await searchOfficeTrends();
        setTrends(result.text);
        setSources(result.sources);
      } catch (err) {
        setTrends("Unable to fetch real-time office trends. Common themes include meeting fatigue and the rise of asynchronous collaboration.");
      } finally {
        setLoading(false);
      }
    };
    fetchTrends();
  }, []);

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Office Intelligence</h1>
        <p className="text-slate-500">Real-time analysis of workplace trends and productivity challenges.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
              </div>
              <h2 className="text-xl font-bold text-slate-800">2024-25 Trend Analysis</h2>
            </div>
            
            {loading ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                <div className="h-4 bg-slate-100 rounded w-full"></div>
                <div className="h-4 bg-slate-100 rounded w-5/6"></div>
                <div className="h-4 bg-slate-100 rounded w-1/2"></div>
              </div>
            ) : (
              <div className="prose max-w-none text-slate-700 leading-relaxed space-y-4">
                <p className="whitespace-pre-wrap">{trends}</p>
              </div>
            )}
          </section>

          {!loading && sources.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">Grounding Sources</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sources.map((source, idx) => (
                  <a 
                    key={idx} 
                    href={source.web?.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all group"
                  >
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0 mr-4 group-hover:bg-indigo-50">
                      <svg className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </div>
                    <span className="text-xs font-bold text-slate-700 truncate">{source.web?.title || "Search Result"}</span>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <section className="bg-indigo-900 p-8 rounded-[2.5rem] text-white shadow-xl">
            <h3 className="text-lg font-bold mb-4">Lumina Recommendations</h3>
            <div className="space-y-4">
              <div className="p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm">
                <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">Addressing Fatigue</p>
                <p className="text-sm text-indigo-50">Enable <span className="font-bold">Focus Mode</span> between 10 AM - 12 PM daily to protect deep work time.</p>
              </div>
              <div className="p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm">
                <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">Hybrid Sync</p>
                <p className="text-sm text-indigo-50">Connect <span className="font-bold">Slack Status</span> to automatically update your "In-Office" visibility.</p>
              </div>
              <div className="p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm">
                <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">Smart Drafts</p>
                <p className="text-sm text-indigo-50">Use the new <span className="font-bold">Draft Assistant</span> for recurring status updates.</p>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Product Roadmap</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-slate-600">Cross-Account Sync (Live)</span>
              </div>
              <div className="flex items-center space-x-3 opacity-50">
                <div className="w-2 h-2 bg-slate-300 rounded-full"></div>
                <span className="text-sm text-slate-600">Semantic File Search (Q3)</span>
              </div>
              <div className="flex items-center space-x-3 opacity-50">
                <div className="w-2 h-2 bg-slate-300 rounded-full"></div>
                <span className="text-sm text-slate-600">Well-being Break Alerts (Q4)</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default InsightsView;
