import { useState, useEffect, useCallback } from 'react';
import type { RecentTrade } from '@/types';
import { fetchRecentTrades, parseRecentTrades } from '@/api/hyperliquid';

export function useRecentTrades(coin: string) {
  const [trades, setTrades] = useState<RecentTrade[]>([]);

  const refresh = useCallback(async () => {
    try {
      const data = await fetchRecentTrades(coin);
      const parsed = parseRecentTrades(data);
      setTrades(parsed);
    } catch {
      // silently fail
    }
  }, [coin]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 1000);
    return () => clearInterval(interval);
  }, [refresh]);

  return trades;
}
