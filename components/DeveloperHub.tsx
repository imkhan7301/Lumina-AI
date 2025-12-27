
import React from 'react';
import { MOCK_GITHUB, MOCK_VERCEL, MOCK_ACTIONS } from '../constants';

const DeveloperHub: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center">
            Vibe Developer Hub 
            <span className="ml-4 px-3 py-1 bg-black text-white text-[10px] rounded-lg uppercase tracking-widest animate-pulse">Live Pipelines</span>
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Synchronizing your personal code stack with Gemini intelligence.</p>
        </div>
        <div className="flex space-x-2">
          <div className="flex items-center space-x-2 px-4 py-2 bg-white rounded-xl border border-slate-100 shadow-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs font-bold text-slate-600">GitHub: Connected</span>
          </div>
          <div className="flex items-center space-x-2 px-4 py-2 bg-white rounded-xl border border-slate-100 shadow-sm">
            <div className="w-2 h-2 bg-black rounded-full"></div>
            <span className="text-xs font-bold text-slate-600">Vercel: Active</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Vercel Status */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] px-2">Vercel Pulse</h3>
          {MOCK_VERCEL.map(project => (
            <div key={project.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg">Δ</div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  project.status === 'ready' ? 'bg-green-50 text-green-600' : 
                  project.status === 'building' ? 'bg-indigo-50 text-indigo-600 animate-pulse' :
                  'bg-red-50 text-red-600 animate-bounce'
                }`}>
                  {project.status}
                </span>
              </div>
              <h4 className="font-black text-slate-900 text-lg mb-1">{project.name}</h4>
              <p className="text-xs text-slate-400 font-bold mb-4">{project.url}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{project.updatedAt}</span>
                <button className="text-[10px] font-black text-black underline uppercase tracking-widest hover:text-indigo-600">Logs</button>
              </div>
              {project.status === 'error' && (
                <div className="mt-4 p-4 bg-red-50 rounded-2xl border border-red-100 flex items-start space-x-3">
                  <div className="w-5 h-5 bg-red-100 rounded-lg flex items-center justify-center text-red-500 shrink-0">!</div>
                  <p className="text-[10px] text-red-900 font-bold leading-relaxed italic">
                    Gemini: "Deployment failed due to a missing environment variable 'VIBE_SECRET' in the production tier."
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* GitHub Actions / CI/CD */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] px-2">Pipeline Status</h3>
          <div className="space-y-4">
            {MOCK_ACTIONS.map(action => (
              <div key={action.id} className="bg-white p-5 rounded-[1.5rem] border border-slate-100 shadow-sm hover:border-indigo-200 transition-all cursor-pointer">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <svg className={`w-4 h-4 ${
                      action.status === 'success' ? 'text-green-500' :
                      action.status === 'failure' ? 'text-red-500' :
                      'text-indigo-500 animate-spin'
                    }`} fill="currentColor" viewBox="0 0 24 24">
                      {action.status === 'success' ? (
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      ) : action.status === 'failure' ? (
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                      ) : (
                        <path d="M12 4V2C6.48 2 2 6.48 2 12h2c0-4.41 3.59-8 8-8zm0 16v2c5.52 0 10-4.48 10-10h-2c0 4.41-3.59 8-8 8zm8-8h2c0-5.52-4.48-10-10-10v2c4.41 0 8 3.59 8 8z"/>
                      )}
                    </svg>
                    <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight">{action.repo}</span>
                  </div>
                  <span className="text-[9px] font-bold text-slate-400">{action.startedAt}</span>
                </div>
                <h5 className="text-xs font-bold text-slate-800 mb-1 truncate">{action.workflowName}</h5>
                <div className="flex items-center space-x-2">
                  <svg className="w-3 h-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                  <span className="text-[9px] font-black text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded uppercase">{action.branch}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GitHub Feed */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] px-2">GitHub Activity Stream</h3>
          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
            {MOCK_GITHUB.map((git, idx) => (
              <div key={git.id} className={`p-8 flex items-center space-x-6 border-b border-slate-50 last:border-none hover:bg-slate-50 transition-colors group`}>
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center group-hover:bg-white transition-colors">
                  <svg className="w-6 h-6 text-slate-900" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-black text-indigo-600">{git.repo}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{git.type}</span>
                  </div>
                  <h5 className="font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{git.title}</h5>
                  <p className="text-xs text-slate-500 font-medium">opened by <span className="text-slate-900 font-bold">{git.author}</span></p>
                </div>
                <div className="flex flex-col items-end">
                  <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${
                    git.status === 'open' ? 'border-green-200 text-green-600 bg-green-50' : 'border-slate-200 text-slate-400 bg-slate-50'
                  }`}>
                    {git.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-md">
                <h3 className="text-2xl font-black tracking-tight mb-4">Gemini Code Synthesis</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-bold">
                  "I've analyzed your Lumina-Core PR and the failing 'End-to-End Tests' pipeline. It seems the new API key format is causing a timeout in the staging environment."
                </p>
              </div>
              <button className="px-8 py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl shadow-white/5 active:scale-95">
                Review Context
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperHub;
