'use client';

import React from 'react';
import { Card } from '../shared/Card';

export const LatencyChart: React.FC = () => {
  return (
    <Card title="Latency Over Time">
        <div className="h-64 flex items-center justify-center text-gray-500">
            Line chart for latency would be here.
        </div>
    </Card>
  );
};
