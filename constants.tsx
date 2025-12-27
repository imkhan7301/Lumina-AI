
import { Email, CalendarEvent, Task, Account, TeamsChannel, VercelProject, GitHubActivity, GitHubAction } from './types';

export const MOCK_ACCOUNTS: Account[] = [
  { id: 'acc1', email: 'alex.rivera@work.com', provider: 'google', color: '#4f46e5', avatar: 'https://picsum.photos/seed/work/100/100' },
  { id: 'acc_teams', email: 'alex.rivera@corp.onmicrosoft.com', provider: 'microsoft', color: '#6264A7', avatar: 'https://picsum.photos/seed/corp/100/100' },
  { id: 'acc_git', email: 'vibecoder_alex', provider: 'github', color: '#24292e', avatar: 'https://github.com/identicons/vibecoder.png' },
  { id: 'acc_vercel', email: 'alex@vercel.com', provider: 'vercel', color: '#000000', avatar: 'https://picsum.photos/seed/vercel/100/100' }
];

export const MOCK_VERCEL: VercelProject[] = [
  { id: 'v1', name: 'lumina-workspace', status: 'ready', updatedAt: '2m ago', url: 'lumina.vercel.app' },
  { id: 'v2', name: 'vibe-ai-api', status: 'error', updatedAt: '15m ago', url: 'api.vibe.dev' },
  { id: 'v3', name: 'portfolio-2025', status: 'ready', updatedAt: 'Yesterday', url: 'alex.dev' }
];

export const MOCK_GITHUB: GitHubActivity[] = [
  { id: 'g1', repo: 'lumina-core', type: 'pr', title: 'feat: add gemini-3-pro support', author: 'vibecoder_alex', status: 'open' },
  { id: 'g2', repo: 'vibe-ui', type: 'issue', title: 'bug: hydration error in dark mode', author: 'user99', status: 'open' },
  { id: 'g3', repo: 'lumina-core', type: 'commit', title: 'refactor: simplify sidebar logic', author: 'vibecoder_alex', status: 'merged' }
];

export const MOCK_ACTIONS: GitHubAction[] = [
  { id: 'a1', repo: 'lumina-core', workflowName: 'CI / Production Deploy', status: 'success', startedAt: '10m ago', branch: 'main' },
  { id: 'a2', repo: 'vibe-ai-api', workflowName: 'End-to-End Tests', status: 'failure', startedAt: '25m ago', branch: 'feat/vibe-stream' },
  { id: 'a3', repo: 'vibe-ui', workflowName: 'Lint & Build', status: 'in_progress', startedAt: '2m ago', branch: 'fix/hydration' },
  { id: 'a4', repo: 'lumina-workspace', workflowName: 'Security Audit', status: 'success', startedAt: '1h ago', branch: 'main' }
];

export const MOCK_CHANNELS: TeamsChannel[] = [
  {
    id: 'ch1',
    name: 'General',
    teamName: 'Product Engineering',
    unreadCount: 12,
    lastMessage: 'Let’s sync on the API migration tomorrow.',
    messages: [
      { id: 'm1', sender: 'Sarah J.', avatar: 'https://picsum.photos/seed/s/50/50', text: 'Hey team, I uploaded the new specs.', timestamp: '10:00 AM', isMention: false },
      { id: 'm2', sender: 'Alex Rivera', avatar: 'https://picsum.photos/seed/rivera/50/50', text: '@Sarah thanks, checking now.', timestamp: '10:05 AM', isMention: false },
      { id: 'm3', sender: 'Marcus K.', avatar: 'https://picsum.photos/seed/m/50/50', text: 'Wait, @Alex we need to check the rate limits first.', timestamp: '10:10 AM', isMention: true }
    ]
  }
];

export const MOCK_EMAILS: Email[] = [
  {
    id: '1',
    accountId: 'acc1',
    sender: 'Sarah Jenkins',
    subject: 'Project Lumina Launch Schedule',
    preview: 'Hi Team, I have attached the final timeline for our Q4 launch...',
    body: 'Hi Team, I have attached the final timeline for our Q4 launch. We need to finalize the marketing collateral by next Tuesday.',
    date: '10:45 AM',
    isPriority: true,
    category: 'work',
    bundle: 'Lumina Launch'
  }
];

export const MOCK_EVENTS: CalendarEvent[] = [
  { 
    id: 'e1', 
    accountId: 'acc_teams', 
    title: 'Daily Standup', 
    start: '2024-05-20T09:00:00', 
    end: '2024-05-20T09:30:00', 
    location: 'Microsoft Teams', 
    type: 'meeting',
    isTeamsMeeting: true 
  }
];

export const MOCK_TASKS: Task[] = [
  { id: 't1', text: 'Review specs from Marcus (Teams)', completed: false, priority: 'high', dueDate: 'Today', source: 'teams' },
  { id: 't2', text: 'Fix hydration bug in vibe-ui (GitHub)', completed: false, priority: 'medium', dueDate: 'Tomorrow', source: 'github' }
];
