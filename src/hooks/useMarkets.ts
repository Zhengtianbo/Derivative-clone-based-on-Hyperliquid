import { useState, useEffect, useCallback } from 'react';
import type { Market } from '@/types';
import { fetchMetaAndAssetCtxs, parseMarkets } from '@/api/hyperliquid';

export function useMarkets() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const [meta, assetCtxs] = await fetchMetaAndAssetCtxs();
      const parsed = parseMarkets(meta, assetCtxs);
      setMarkets(parsed);
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 5000);
    return () => clearInterval(interval);
  }, [refresh]);

  return { markets, loading, error, refresh };
}
