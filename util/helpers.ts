
export const calculatePercentile = (arr: number[], percentile: number): number => {
  if (arr.length === 0) return 0;
  arr.sort((a, b) => a - b);
  const index = (percentile / 100) * (arr.length - 1);
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) {
    return arr[lower];
  }
  const weight = index - lower;
  return arr[lower] * (1 - weight) + arr[upper] * weight;
};

export const formatMilliseconds = (ms: number): string => {
    if (ms < 1000) {
        return `${Math.round(ms)}ms`;
    }
    return `${(ms / 1000).toFixed(2)}s`;
}

export const getTrendIndicator = (delta: number) => {
    if (delta > 0) return { icon: '▲', color: 'text-red-500' };
    if (delta < 0) return { icon: '▼', color: 'text-green-500' };
    return { icon: '', color: 'text-gray-400' };
};
