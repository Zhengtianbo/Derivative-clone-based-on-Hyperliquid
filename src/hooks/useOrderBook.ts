import { useState, useEffect, useCallback } from 'react';
import type { OrderBook } from '@/types';
import { fetchL2Book, parseOrderBook } from '@/api/hyperliquid';

export function useOrderBook(coin: string) {
  const [orderBook, setOrderBook] = useState<OrderBook>({ asks: [], bids: [], spread: 0, spreadPercent: 0 });
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await fetchL2Book(coin);
      const parsed = parseOrderBook(data);
      setOrderBook(parsed);
      setLoading(false);
    } catch {
      setLoading(false);
    }
  }, [coin]);

  useEffect(() => {
    setLoading(true);
    refresh();
    const interval = setInterval(refresh, 500);
    return () => clearInterval(interval);
  }, [refresh]);

  return { orderBook, loading };
}
