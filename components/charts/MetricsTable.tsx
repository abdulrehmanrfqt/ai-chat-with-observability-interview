'use client';

import React from 'react';
import { Card } from '../shared/Card';

interface Column<T> {
    header: string;
    accessor: (row: T) => string | number;
}

interface MetricsTableProps<T> {
    title: string;
    data: T[];
    columns: Column<T>[];
}

export function MetricsTable<T>({ title, data, columns }: MetricsTableProps<T>) {
    return (
        <Card title={title} className="xl:col-span-1">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-cyan-400 uppercase bg-gray-700">
                        <tr>
                            {columns.map((col, index) => (
                                <th key={index} scope="col" className="px-4 py-2">
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, rowIndex) => (
                            <tr key={rowIndex} className="bg-gray-800 border-b border-gray-700 hover:bg-gray-600">
                                {columns.map((col, colIndex) => (
                                    <td key={colIndex} className="px-4 py-2">
                                        {col.accessor(row)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {data.length === 0 && <p className="text-center p-4 text-gray-500">No data available.</p>}
            </div>
        </Card>
    );
}