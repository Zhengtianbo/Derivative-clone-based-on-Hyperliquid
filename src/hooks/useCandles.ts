import { useState, useEffect, useCallback } from 'react';
import type { Candle, TimeFrame } from '@/types';
import { fetchCandleSnapshot, parseCandles } from '@/api/hyperliquid';

const INTERVAL_MAP: Record<TimeFrame, string> = {
  '5m': '5m',
  '15m': '15m',
  '1h': '1h',
  '4h': '4h',
  D: '1d',
  W: '1w',
};

export function useCandles(coin: string, timeframe: TimeFrame) {
  const [candles, setCandles] = useState<Candle[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchCandleSnapshot(coin, INTERVAL_MAP[timeframe]);
      const parsed = parseCandles(data);
      setCandles(parsed);
      setLoading(false);
    } catch {
      setLoading(false);
    }
  }, [coin, timeframe]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 10000);
    return () => clearInterval(interval);
  }, [refresh]);

  return { candles, loading };
}
