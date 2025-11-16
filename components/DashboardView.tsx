
import React, { useState, useEffect, useCallback } from 'react';
import { analyticsService } from '../services/analyticsService';
import { storageService } from '../services/storageService';
import { type AnalyticsData, type User } from '../types';
import { Card } from './shared/Card';
import { LatencyChart } from './charts/LatencyChart';
import { VolumeChart } from './charts/VolumeChart';
import { MetricsTable } from './charts/MetricsTable';
import { formatMilliseconds, getTrendIndicator } from '../util/helpers';
import { Icon } from './shared/Icon';

const MetricDisplay: React.FC<{ label: string; value: string | number; trend?: number }> = ({ label, value, trend }) => {
    const trendInfo = trend !== undefined ? getTrendIndicator(trend) : null;
    return (
        <div className="text-center">
            <p className="text-sm text-gray-400">{label}</p>
            <p className="text-2xl font-bold text-white">
                {value}
                {trendInfo && (
                    <span className={`ml-2 text-sm font-normal ${trendInfo.color}`}>{trendInfo.icon} {Math.abs(trend).toFixed(1)}%</span>
                )}
            </p>
        </div>
    );
};

export const DashboardView: React.FC = () => {
    const [data, setData] = useState<AnalyticsData | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [selectedUser, setSelectedUser] = useState<string>('all');
    const [timeRange, setTimeRange] = useState<'24h' | '7d'>('24h');
    const [isLoading, setIsLoading] = useState(true);

    const loadDashboardData = useCallback(async () => {
        setIsLoading(true);
        const loadedUsers = await storageService.getUsers();
        if (users.length === 0) {
            setUsers(loadedUsers);
        }
        const analyticsData = await analyticsService.getAnalytics(loadedUsers, selectedUser, timeRange);
        setData(analyticsData);
        setIsLoading(false);
    }, [selectedUser, timeRange, users.length]);

    useEffect(() => {
        loadDashboardData();
    }, [loadDashboardData]);

    if (isLoading || !data) {
        return (
            <div className="p-8 text-center flex flex-col items-center justify-center h-full">
                <Icon name="loading" className="w-12 h-12 mb-4" />
                <p>Loading analytics...</p>
            </div>
        );
    }

    return (
        <div className="h-full overflow-y-auto p-6 bg-gray-900 text-white space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
                <div className="flex items-center gap-4">
                    <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)} className="bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none">
                        <option value="all">All Users</option>
                        {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
                    </select>
                    <div className="flex rounded-md bg-gray-700">
                        <button onClick={() => setTimeRange('24h')} className={`px-3 py-1 text-sm rounded-l-md ${timeRange === '24h' ? 'bg-cyan-600' : 'hover:bg-gray-600'}`}>24h</button>
                        <button onClick={() => setTimeRange('7d')} className={`px-3 py-1 text-sm rounded-r-md ${timeRange === '7d' ? 'bg-cyan-600' : 'hover:bg-gray-600'}`}>7d</button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card title="Volume">
                    <MetricDisplay label="Total Chats" value={data.volume.totalChats} />
                </Card>
                <Card title="Suggestion Clicks">
                     <MetricDisplay label="Click Rate" value={`${data.volume.suggestionClickRate.toFixed(1)}%`} />
                </Card>
                <Card title="Avg. Latency">
                     <MetricDisplay label="Response Time" value={formatMilliseconds(data.latency.avgResponseLatency)} trend={data.trends.latencyDelta} />
                </Card>
                <Card title="Avg. Size">
                     <MetricDisplay label="Word Count" value={data.size.avgWordCount.toFixed(0)} trend={data.trends.sizeDelta} />
                </Card>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <Card title="Performance Metrics">
                    <div className="grid grid-cols-3 gap-4 pt-2">
                        <MetricDisplay label="P95 Latency" value={formatMilliseconds(data.latency.p95ResponseLatency)} />
                        <MetricDisplay label="Avg. TTFT" value={formatMilliseconds(data.latency.avgTTFT)} />
                        <MetricDisplay label="Avg. Gen Time" value={formatMilliseconds(data.latency.avgGenerationTime)} />
                    </div>
                 </Card>
                 <VolumeChart data={data.volume.messagesPerUser} />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <MetricsTable title="Top 10 Slowest Turns" data={data.tables.slowestTurns} columns={[
                    { header: 'Prompt', accessor: (row) => row.text.substring(0, 30) + '...' },
                    { header: 'Latency', accessor: (row) => formatMilliseconds(row.timings.completedAt - row.timings.requestStart) }
                ]} />
                 <MetricsTable title="Top Clicked Suggestions" data={data.tables.topClickedSuggestions} columns={[
                    { header: 'Suggestion', accessor: (row) => row.text },
                    { header: 'Clicks', accessor: (row) => row.clicks }
                ]} />
                 <MetricsTable title="Suggestion Ratings" data={data.tables.suggestionRatings} columns={[
                    { header: 'Suggestion', accessor: (row) => row.text },
                    { header: 'Upvotes 👍', accessor: (row) => row.upvotes },
                    { header: 'Downvotes 👎', accessor: (row) => row.downvotes }
                ]} />
            </div>
        </div>
    );
};
