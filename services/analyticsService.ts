
import { storageService } from './storageService';
import { type User, type Message, type AnalyticsData } from '../types';
import { calculatePercentile } from '../util/helpers';

class AnalyticsService {
    async getAnalytics(users: User[], userId: string | 'all', timeRange: '24h' | '7d'): Promise<AnalyticsData> {
        const now = Date.now();
        const timeLimit = timeRange === '24h' ? 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000;
        
        const [sessions, allMessages, allSuggestions] = await Promise.all([
            storageService.getSessions(),
            storageService.getMessages(),
            storageService.getSuggestions()
        ]);

        const filterMessages = (messages: Message[], from: number, to: number) => 
            messages.filter(m => {
                const messageTime = m.timings?.requestStart || now; // Fallback for user messages
                const userMatch = userId === 'all' || m.userId === userId;
                return userMatch && messageTime >= from && messageTime < to;
            });
            
        const currentMessages = filterMessages(allMessages, now - timeLimit, now);
        const previousMessages = filterMessages(allMessages, now - 2 * timeLimit, now - timeLimit);

        const currentAssistantMessages = currentMessages.filter(m => m.role === 'assistant' && m.timings);

        // Volume Metrics
        const relevantSessions = sessions.filter(s => {
            const userMatch = userId === 'all' || s.userId === userId;
            return userMatch && s.startedAt >= (now - timeLimit);
        });
        const messagesPerUser = users.reduce((acc, user) => {
            acc[user.name] = allMessages.filter(m => m.userId === user._id).length;
            return acc;
        }, {} as { [userName: string]: number });
        
        const suggestionsForPeriod = allSuggestions.filter(s => s.generatedAt >= (now - timeLimit));
        const clickedSuggestions = suggestionsForPeriod.filter(s => s.clicked).length;
        const suggestionClickRate = suggestionsForPeriod.length > 0 ? (clickedSuggestions / suggestionsForPeriod.length) * 100 : 0;

        // Latency Metrics
        const responseLatencies = currentAssistantMessages.map(m => m.timings!.completedAt - m.timings!.requestStart);
        const ttfts = currentAssistantMessages.map(m => m.timings!.firstTokenAt! - m.timings!.requestStart).filter(t => t > 0);
        const generationTimes = currentAssistantMessages.map(m => m.timings!.completedAt - m.timings!.firstTokenAt!).filter(t => t > 0);
        
        const avg = (arr: number[]) => arr.length > 0 ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
        const avgResponseLatency = avg(responseLatencies);
        const p95ResponseLatency = calculatePercentile(responseLatencies, 95);

        // Size Metrics
        const wordCounts = currentAssistantMessages.map(m => m.wordCount);
        const tokenEsts = currentAssistantMessages.map(m => m.tokenEst);

        // Trends
        const prevAssistantMessages = previousMessages.filter(m => m.role === 'assistant' && m.timings);
        const prevAvgLatency = avg(prevAssistantMessages.map(m => m.timings!.completedAt - m.timings!.requestStart));
        const prevAvgSize = avg(prevAssistantMessages.map(m => m.wordCount));
        const latencyDelta = prevAvgLatency > 0 ? ((avgResponseLatency - prevAvgLatency) / prevAvgLatency) * 100 : 0;
        const sizeDelta = prevAvgSize > 0 ? ((avg(wordCounts) - prevAvgSize) / prevAvgSize) * 100 : 0;

        // Tables
        const slowestTurns = [...currentAssistantMessages]
            .sort((a, b) => (b.timings!.completedAt - b.timings!.requestStart) - (a.timings!.completedAt - a.timings!.requestStart))
            .slice(0, 10);
            
        const topClickedSuggestions = suggestionsForPeriod
            .filter(s => s.clicked)
            .reduce((acc, s) => {
                acc[s.text] = (acc[s.text] || 0) + 1;
                return acc;
            }, {} as Record<string, number>);

        const suggestionRatings = suggestionsForPeriod
            .reduce((acc, s) => {
                if (!acc[s.text]) {
                    acc[s.text] = { upvotes: 0, downvotes: 0 };
                }
                if (s.rating === 'up') {
                    acc[s.text].upvotes += 1;
                } else if (s.rating === 'down') {
                    acc[s.text].downvotes += 1;
                }
                return acc;
            }, {} as Record<string, { upvotes: number; downvotes: number }>);
        
        return {
            volume: {
                totalChats: relevantSessions.length,
                messagesPerUser,
                suggestionClickRate,
            },
            latency: {
                avgResponseLatency,
                p95ResponseLatency,
                avgTTFT: avg(ttfts),
                avgGenerationTime: avg(generationTimes),
            },
            size: {
                avgWordCount: avg(wordCounts),
                avgTokenEst: avg(tokenEsts),
            },
            trends: {
                latencyDelta,
                sizeDelta,
            },
            tables: {
                slowestTurns,
                topClickedSuggestions: Object.entries(topClickedSuggestions)
                    .map(([text, clicks]) => ({ text, clicks }))
                    .sort((a, b) => b.clicks - a.clicks)
                    .slice(0, 10),
                suggestionRatings: Object.entries(suggestionRatings)
                    .map(([text, { upvotes, downvotes }]) => ({ text, upvotes, downvotes }))
                    .sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes))
                    .slice(0, 10),
            },
        };
    }
}

export const analyticsService = new AnalyticsService();
