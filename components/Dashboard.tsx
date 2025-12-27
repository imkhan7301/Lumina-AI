
import React, { useEffect, useState } from 'react';
import { Email, CalendarEvent, Task } from '../types';
import { getDailyBriefing } from '../services/geminiService';

interface DashboardProps {
  emails: Email[];
  events: CalendarEvent[];
  tasks: Task[];
}

const Dashboard: React.FC<DashboardProps> = ({ emails, events, tasks }) => {
  const [briefing, setBriefing] = useState<string>('Synthesizing your Teams workspace and inbox...');
  const [loading, setLoading] = useState(true);
  const [isFocusMode, setIsFocusMode] = useState(false);

  useEffect(() => {
    const fetchBriefing = async () => {
      try {
        const result = await getDailyBriefing(emails, events);
        setBriefing(result);
      } catch (err) {
        setBriefing("Teams is buzzing today! You have 12 unread mentions in General.");
      } finally {
        setLoading(false);
      }
    };
    fetchBriefing();
  }, [emails, events]);

  const stats = [
    { label: 'Teams Pings', value: '12', color: 'bg-[#6264A7]' },
    { label: 'Inbox', value: emails.length.toString(), color: 'bg-indigo-500' },
    { label: 'Upcoming', value: events.length.toString(), color: 'bg-purple-500' },
  ];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header & AI Briefing */}
      <section className="bg-gradient-to-br from-[#4b4d81] to-[#6264A7] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-5xl font-black tracking-tighter mb-2">Morning, Alex</h1>
              <p className="text-[#c8c9e4] font-bold text-sm uppercase tracking-[0.2em]">Connected to Microsoft Teams Corp</p>
            </div>
            <button 
              onClick={() => setIsFocusMode(!isFocusMode)}
              className={`flex items-center space-x-3 px-8 py-4 rounded-2xl font-black transition-all ${
                isFocusMode ? 'bg-[#c8c9e4] text-[#4b4d81]' : 'bg-white/10 hover:bg-white/20 text-white border border-white/20 shadow-xl'
              }`}
            >
              <div className={`w-3 h-3 rounded-full ${isFocusMode ? 'bg-red-500 animate-ping' : 'bg-green-400'}`}></div>
              <span>{isFocusMode ? 'Focusing...' : 'Start Flow'}</span>
            </button>
          </div>
          
          <div className="bg-white/10 backdrop-blur-2xl rounded-[2.5rem] p-10 border border-white/20 shadow-2xl">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#c8c9e4]">Unified Intelligence Hub</span>
            </div>
            <p className="text-2xl text-white leading-relaxed font-bold italic opacity-95">
              {loading ? "Decrypting channel noise and meeting schedules..." : briefing}
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] -mr-64 -mt-64"></div>
      </section>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-3 group-hover:text-[#6264A7] transition-colors">{stat.label}</p>
            <p className="text-5xl font-black text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Teams Timeline */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[3.5rem] shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Active Stream</h3>
            <span className="px-4 py-2 bg-[#6264A7]/5 text-[#6264A7] text-[10px] font-black uppercase tracking-widest rounded-xl border border-[#6264A7]/10">Live Feed</span>
          </div>
          <div className="space-y-8">
            {events.map((event) => (
              <div key={event.id} className="flex items-center space-x-8 group">
                <div className={`w-20 h-20 rounded-[2rem] flex flex-col items-center justify-center border transition-all duration-300 ${
                  event.isTeamsMeeting ? 'bg-[#6264A7]/5 border-[#6264A7]/10' : 'bg-slate-50 border-slate-100'
                }`}>
                  <span className={`text-[10px] font-black uppercase ${event.isTeamsMeeting ? 'text-[#6264A7]' : 'text-slate-400'}`}>May</span>
                  <span className="text-3xl font-black text-slate-900 leading-none">20</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-slate-900 text-xl tracking-tight">{event.title}</h4>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-sm text-slate-500 font-bold">{new Date(event.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span className="w-2 h-2 bg-slate-200 rounded-full"></span>
                    <span className="text-sm text-slate-400 font-bold flex items-center">
                      {event.isTeamsMeeting && <svg className="w-4 h-4 mr-1.5 text-[#6264A7]" fill="currentColor" viewBox="0 0 24 24"><path d="M21 7.25c0-.69-.56-1.25-1.25-1.25H4.25c-.69 0-1.25.56-1.25 1.25v9.5c0 .69.56 1.25 1.25 1.25h15.5c.69 0 1.25-.56 1.25-1.25v-9.5z" /></svg>}
                      {event.location}
                    </span>
                  </div>
                </div>
                {event.isTeamsMeeting && (
                  <button className="px-6 py-3 bg-[#6264A7] text-white rounded-2xl font-black text-xs hover:bg-[#4b4d81] transition-all shadow-lg shadow-[#6264a7]/20">Join Call</button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Proactive Intelligence */}
        <div className="space-y-10">
          <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6264A7]/20 rounded-full blur-3xl group-hover:bg-[#6264A7]/30 transition-all"></div>
            <div className="flex items-center space-x-3 mb-6 relative">
              <svg className="w-6 h-6 text-[#6264A7]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <h3 className="font-black tracking-tight text-lg">AI Meeting Scout</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-bold mb-8">
              "Reviewing @Marcus's notes from Engineering. There's an unassigned task regarding the SF venue booking."
            </p>
            <button className="w-full py-4 bg-[#6264A7] hover:bg-[#4b4d81] rounded-2xl font-black text-xs transition-all shadow-xl shadow-[#6264a7]/20 active:scale-95 uppercase tracking-widest">
              Assign to me
            </button>
          </div>

          <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-slate-100">
            <h3 className="text-xl font-black text-slate-900 mb-8 tracking-tight">Workload Sync</h3>
            <div className="space-y-6">
              {['Sarah Jenkins', 'Marcus Kane', 'Elena West'].map(name => (
                <div key={name} className="flex justify-between items-center group cursor-pointer">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-2xl bg-slate-100 group-hover:scale-110 transition-transform"></div>
                    <span className="text-sm font-black text-slate-900 group-hover:text-[#6264A7] transition-colors">{name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-sm shadow-green-200 animate-pulse"></div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Online</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
