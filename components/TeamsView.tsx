
import React, { useState } from 'react';
import { TeamsChannel } from '../types';
import { MOCK_CHANNELS } from '../constants';
import { summarizeTeamsChannel } from '../services/geminiService';

const TeamsView: React.FC = () => {
  const [channels] = useState<TeamsChannel[]>(MOCK_CHANNELS);
  const [selectedChannel, setSelectedChannel] = useState<TeamsChannel | null>(MOCK_CHANNELS[0]);
  const [summaries, setSummaries] = useState<Record<string, string>>({});
  const [isSummarizing, setIsSummarizing] = useState(false);

  const handleCatchUp = async (channel: TeamsChannel) => {
    setIsSummarizing(true);
    try {
      const summary = await summarizeTeamsChannel(channel);
      setSummaries(prev => ({ ...prev, [channel.id]: summary }));
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="flex h-full bg-slate-50 overflow-hidden">
      {/* Teams Channel List */}
      <div className="w-80 border-r border-slate-200 bg-white flex flex-col">
        <div className="p-8 border-b border-slate-100">
          <h2 className="text-2xl font-black text-[#6264A7] tracking-tight flex items-center space-x-2">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M21 7.25c0-.69-.56-1.25-1.25-1.25H4.25c-.69 0-1.25.56-1.25 1.25v9.5c0 .69.56 1.25 1.25 1.25h15.5c.69 0 1.25-.56 1.25-1.25v-9.5zM12.5 14h-1v-4h1v4zm-3-1h-1v-2h1v2zm6 0h-1v-2h1v2z" /></svg>
            <span>Teams Hub</span>
          </h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="space-y-1">
            <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Channels</p>
            {channels.map(ch => (
              <div 
                key={ch.id}
                onClick={() => setSelectedChannel(ch)}
                className={`p-4 rounded-2xl cursor-pointer transition-all ${
                  selectedChannel?.id === ch.id ? 'bg-[#6264A7]/10 text-[#6264A7]' : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-sm truncate"># {ch.name}</span>
                  {ch.unreadCount > 0 && (
                    <span className="px-2 py-0.5 bg-red-500 text-white rounded-full text-[9px] font-black animate-pulse">
                      {ch.unreadCount}
                    </span>
                  )}
                </div>
                <p className="text-[10px] font-medium text-slate-400 truncate opacity-70">{ch.teamName}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Direct Messages</p>
            <div className="px-4 text-xs font-bold text-slate-400 py-2">No active DM pings</div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden">
        {selectedChannel ? (
          <div className="flex flex-col h-full">
            <div className="px-10 py-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/20">
              <div>
                <h3 className="text-xl font-black text-slate-900 leading-none"># {selectedChannel.name}</h3>
                <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">{selectedChannel.teamName}</p>
              </div>
              <button 
                onClick={() => handleCatchUp(selectedChannel)}
                disabled={isSummarizing}
                className="flex items-center space-x-2 px-6 py-3 bg-[#6264A7] text-white rounded-2xl font-bold hover:bg-[#4b4d81] transition-all shadow-lg shadow-[#6264a7]/20 disabled:opacity-50"
              >
                <svg className={`w-4 h-4 ${isSummarizing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <span>{isSummarizing ? 'Generating Catch-up...' : 'Gemini Catch-up'}</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide bg-slate-50/10">
              {summaries[selectedChannel.id] && (
                <div className="max-w-3xl mx-auto p-8 bg-[#6264A7]/5 rounded-[2.5rem] border border-[#6264A7]/10 relative shadow-sm mb-12 animate-in zoom-in duration-300">
                  <div className="absolute -top-3 left-8 px-4 py-1 bg-[#6264A7] rounded-full text-[10px] font-black text-white uppercase tracking-widest shadow-md">Lumina Intelligence Brief</div>
                  <p className="text-[#6264A7] text-lg leading-relaxed font-semibold italic">
                    "{summaries[selectedChannel.id]}"
                  </p>
                </div>
              )}

              {selectedChannel.messages.map(msg => (
                <div key={msg.id} className={`flex items-start space-x-4 max-w-3xl mx-auto ${msg.isMention ? 'bg-amber-50/50 p-6 rounded-[2rem] border border-amber-100 shadow-sm' : ''}`}>
                  <img src={msg.avatar} alt="" className="w-12 h-12 rounded-2xl shadow-sm border-2 border-white" />
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-1">
                      <span className="font-black text-slate-900 text-sm">{msg.sender}</span>
                      <span className="text-[10px] font-bold text-slate-400">{msg.timestamp}</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed font-medium">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-white border-t border-slate-100">
              <div className="max-w-4xl mx-auto flex items-center space-x-4">
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    placeholder={`Reply to #${selectedChannel.name}...`}
                    className="w-full pl-6 pr-4 py-4 bg-slate-50 border-none rounded-[1.5rem] text-sm focus:ring-4 focus:ring-[#6264A7]/5 focus:bg-white outline-none transition-all shadow-inner"
                  />
                  <div className="absolute right-4 top-4 flex space-x-2">
                    <button className="text-slate-300 hover:text-[#6264A7] transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </button>
                    <button className="text-slate-300 hover:text-[#6264A7] transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.414a4 4 0 00-5.656-5.656l-6.415 6.414a6 6 0 108.486 8.486L20.5 13" /></svg>
                    </button>
                  </div>
                </div>
                <button className="p-4 bg-[#6264A7] text-white rounded-2xl shadow-lg shadow-[#6264a7]/20 hover:bg-[#4b4d81] transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-300 p-12 text-center bg-slate-50/30">
            <div className="w-32 h-32 bg-white rounded-[3rem] flex items-center justify-center mb-8 shadow-xl border border-white">
              <svg className="w-16 h-16 text-[#6264A7]/20" fill="currentColor" viewBox="0 0 24 24"><path d="M21 7.25c0-.69-.56-1.25-1.25-1.25H4.25c-.69 0-1.25.56-1.25 1.25v9.5c0 .69.56 1.25 1.25 1.25h15.5c.69 0 1.25-.56 1.25-1.25v-9.5z" /></svg>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">Microsoft Teams Unified Hub</h3>
            <p className="max-w-sm text-slate-500 font-medium">Connect with your engineering and product teams. Gemini is watching your mentions and unread threads.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamsView;
