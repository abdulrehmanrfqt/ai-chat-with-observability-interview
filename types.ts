
export type Role = 'user' | 'assistant';
export type View = 'chat' | 'dashboard';

export interface User {
  _id: string;
  name: string;
}

export interface Session {
  _id: string;
  userId: string;
  startedAt: number;
  model: string;
}

export interface MessageTimings {
  requestStart: number;
  firstTokenAt: number | null;
  completedAt: number;
}

export interface Message {
  _id: string;
  sessionId: string;
  userId: string;
  role: Role;
  text: string;
  wordCount: number;
  tokenEst: number;
  timings?: MessageTimings;
  suggestions?: Suggestion[];
  isStreaming?: boolean;
}

export interface Suggestion {
  _id: string;
  sessionId: string;
  messageId: string; // ID of the assistant message that spawned this
  text: string;
  rating: 'up' | 'down' | null;
  clicked: boolean;
  clickedAt: number | null;
  generatedAt: number;
}

export interface AnalyticsData {
    volume: {
        totalChats: number;
        messagesPerUser: { [userName: string]: number };
        suggestionClickRate: number;
    };
    latency: {
        avgResponseLatency: number;
        p95ResponseLatency: number;
        avgTTFT: number;
        avgGenerationTime: number;
    };
    size: {
        avgWordCount: number;
        avgTokenEst: number;
    };
    trends: {
        latencyDelta: number;
        sizeDelta: number;
    };
    tables: {
        slowestTurns: Message[];
        topClickedSuggestions: { text: string; clicks: number }[];
        suggestionRatings: { text: string; upvotes: number; downvotes: number }[];
    };
}