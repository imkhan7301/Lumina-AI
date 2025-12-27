
export interface MarketTrend {
  symbol: string;
  change: string;
  isUp: boolean;
}

export interface PulseData {
  xTrends: string[];
  stocks: MarketTrend[];
  crypto: MarketTrend[];
}

export interface TeamsMessage {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  timestamp: string;
  isMention: boolean;
}

export interface TeamsChannel {
  id: string;
  name: string;
  teamName: string;
  unreadCount: number;
  lastMessage: string;
  messages: TeamsMessage[];
  aiSummary?: string;
}

export interface Account {
  id: string;
  email: string;
  provider: 'google' | 'microsoft' | 'apple' | 'github' | 'vercel' | 'custom';
  color: string;
  avatar?: string;
}

export interface VercelProject {
  id: string;
  name: string;
  status: 'ready' | 'error' | 'building';
  updatedAt: string;
  url: string;
}

export interface GitHubActivity {
  id: string;
  repo: string;
  type: 'pr' | 'issue' | 'commit';
  title: string;
  author: string;
  status: 'open' | 'closed' | 'merged';
}

export interface GitHubAction {
  id: string;
  repo: string;
  workflowName: string;
  status: 'success' | 'failure' | 'in_progress' | 'queued';
  startedAt: string;
  branch: string;
}

export interface Email {
  id: string;
  accountId: string;
  sender: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  isPriority: boolean;
  category: 'work' | 'personal' | 'finance' | 'newsletter';
  bundle?: string;
}

export interface CalendarEvent {
  id: string;
  accountId: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  description?: string;
  type: 'meeting' | 'social' | 'deadline' | 'personal';
  isTeamsMeeting?: boolean;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  source?: 'teams' | 'email' | 'github' | 'manual';
}

export interface SpamAnalysis {
  isSpam: boolean;
  category: 'malicious' | 'marketing' | 'newsletter' | 'legitimate';
  reason: string;
}

export interface Provider {
  id: string;
  name: string;
  type: 'all' | 'email' | 'task' | 'dev';
  status: 'connected' | 'disconnected' | 'syncing';
  lastSync?: string;
  icon: string;
  brandColor: string;
}

export type Persona = 'work' | 'vibe';
export type ViewType = 'dashboard' | 'email' | 'teams' | 'developer' | 'calendar' | 'tasks' | 'integrations' | 'insights' | 'spam-shield' | 'settings';
