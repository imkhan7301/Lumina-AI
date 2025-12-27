
import React, { useEffect, useState } from 'react';
import { fetchLiveMarketData } from '../services/geminiService';
import { PulseData } from '../types';

const LivePulse: React.FC = () => {
  const [data, setData] = useState<PulseData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const res = await fetchLiveMarketData();
      setData(res);
      setLoading(false);
    };
    load();
    // Refresh every 5 minutes
    const interval = setInterval(load, 300000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return (
    <div className="px-12 py-4 flex space-x-4 overflow-hidden animate-pulse">
      {[1, 2, 3].map(i => (
        <div key={i} className="h-14 w-64 bg-slate-200 rounded-2xl shrink-0"></div>
      ))}
    </div>
  );

  return (
    <div className="px-12 py-3 bg-white/40 border-b border-slate-100 backdrop-blur-md overflow-x-auto scrollbar-hide flex items-center space-x-6 scroll-smooth">
      {/* X Trends */}
      <div className="flex items-center space-x-3 shrink-0">
        <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-black text-xs">X</div>
        <div className="flex space-x-2">
          {data?.xTrends.map((t, i) => (
            <span key={i} className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md whitespace-nowrap">#{t}</span>
          ))}
        </div>
      </div>

      <div className="w-px h-6 bg-slate-200 shrink-0"></div>

      {/* Stocks */}
      <div className="flex items-center space-x-4 shrink-0">
        <span className="text-[10px] font-black uppercase text-slate-400 tracking-tighter">Market</span>
        <div className="flex space-x-4">
          {data?.stocks.map((s, i) => (
            <div key={i} className="flex items-center space-x-1.5">
              <span className="text-xs font-black text-slate-800">{s.symbol}</span>
              <span className={`text-[10px] font-bold ${s.isUp ? 'text-green-500' : 'text-red-500'}`}>
                {s.isUp ? '▲' : '▼'} {s.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-px h-6 bg-slate-200 shrink-0"></div>

      {/* Crypto */}
      <div className="flex items-center space-x-4 shrink-0">
        <span className="text-[10px] font-black uppercase text-slate-400 tracking-tighter">Crypto</span>
        <div className="flex space-x-4">
          {data?.crypto.map((c, i) => (
            <div key={i} className="flex items-center space-x-1.5">
              <span className="text-xs font-black text-slate-800">{c.symbol}</span>
              <span className={`text-[10px] font-bold ${c.isUp ? 'text-green-500' : 'text-red-500'}`}>
                {c.isUp ? '▲' : '▼'} {c.change}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Live Indicator */}
      <div className="ml-auto shrink-0 flex items-center space-x-2 px-3 py-1 bg-green-50 rounded-full border border-green-100">
        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
        <span className="text-[8px] font-black text-green-700 uppercase tracking-widest">Real-time Intelligence</span>
      </div>
    </div>
  );
};

export default LivePulse;
