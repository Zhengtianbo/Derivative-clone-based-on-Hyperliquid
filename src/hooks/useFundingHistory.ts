import { useState, useEffect, useCallback } from 'react';
import { fetchFundingHistory } from '@/api/hyperliquid';

export interface FundingEntry {
  coin: string;
  fundingRate: number;
  premium: number;
  time: number;
}

export function useFundingHistory(coin: string) {
  const [entries, setEntries] = useState<FundingEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await fetchFundingHistory(coin);
      const parsed = data.map((d: any) => ({
        coin: d.coin,
        fundingRate: parseFloat(d.fundingRate || 0),
        premium: parseFloat(d.premium || 0),
        time: d.time,
      }));
      setEntries(parsed);
      setLoading(false);
    } catch {
      setLoading(false);
    }
  }, [coin]);

  useEffect(() => {
    setLoading(true);
    refresh();
  }, [refresh]);

  return { entries, loading };
}
