'use client';

import React from 'react';
import { Card } from '../shared/Card';

interface VolumeChartProps {
    data: { [userName: string]: number };
}

export const VolumeChart: React.FC<VolumeChartProps> = ({ data }) => {
    const entries: [string, number][] = Object.entries(data);
    const maxValue = Math.max(...entries.map(([, value]) => value), 1);
    
    return (
        <Card title="Messages Per User">
            <div className="space-y-2 h-full flex flex-col">
                {entries.map(([name, value]) => (
                    <div key={name} className="flex items-center gap-2">
                        <span className="w-16 text-sm text-right text-gray-400">{name}</span>
                        <div className="flex-1 bg-gray-700 rounded-full h-6">
                            <div 
                                className="bg-cyan-500 h-6 rounded-full flex items-center justify-end pr-2 text-white text-xs font-bold"
                                style={{ width: `${(value / maxValue) * 100}%`}}
                            >
                               {value}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};