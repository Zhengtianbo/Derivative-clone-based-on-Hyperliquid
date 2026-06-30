import type { Market, OrderBook, RecentTrade, Candle } from '@/types';

const API_URL = 'https://api.hyperliquid.xyz';

export async function fetchAllMids(): Promise<Record<string, string>> {
  const res = await fetch(`${API_URL}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'allMids' }),
  });
  if (!res.ok) throw new Error('Failed to fetch mids');
  return res.json();
}

export async function fetchMetaAndAssetCtxs(): Promise<[any, any[]]> {
  const res = await fetch(`${API_URL}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'metaAndAssetCtxs' }),
  });
  if (!res.ok) throw new Error('Failed to fetch meta');
  return res.json();
}

export async function fetchL2Book(coin: string): Promise<any> {
  const res = await fetch(`${API_URL}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'l2Book', coin }),
  });
  if (!res.ok) throw new Error('Failed to fetch L2 book');
  return res.json();
}

export async function fetchRecentTrades(coin: string): Promise<any[]> {
  const res = await fetch(`${API_URL}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'recentTrades', coin }),
  });
  if (!res.ok) throw new Error('Failed to fetch recent trades');
  return res.json();
}

export async function fetchCandleSnapshot(coin: string, interval: string): Promise<any[]> {
  const res = await fetch(`${API_URL}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'candleSnapshot',
      req: { coin, interval, startTime: Date.now() - 30 * 24 * 60 * 60 * 1000, endTime: Date.now() },
    }),
  });
  if (!res.ok) throw new Error('Failed to fetch candles');
  return res.json();
}

export function parseMarkets(meta: any, assetCtxs: any[]): Market[] {
  const universe = meta.universe || [];
  return universe.map((asset: any, i: number) => {
    const ctx = assetCtxs[i] || {};
    return {
      symbol: asset.name,
      name: asset.name,
      price: parseFloat(ctx.midPx || 0),
      change24h: parseFloat(ctx.dayNtlVlm || 0) > 0
        ? ((parseFloat(ctx.midPx || 0) - parseFloat(ctx.prevDayPx || ctx.midPx || 0)) / parseFloat(ctx.prevDayPx || ctx.midPx || 1)) * 100
        : 0,
      volume24h: parseFloat(ctx.dayNtlVlm || 0),
      openInterest: parseFloat(ctx.openInterest || 0),
      fundingRate: parseFloat(ctx.funding || 0),
      markPrice: parseFloat(ctx.markPx || 0),
      oraclePrice: parseFloat(ctx.oraclePx || 0),
    };
  });
}

export function parseOrderBook(data: any): OrderBook {
  const levels = data.levels || [];
  const rawAsks: Array<{ px: string; sz: string; n: number }> = levels[0] || [];
  const rawBids: Array<{ px: string; sz: string; n: number }> = levels[1] || [];

  const asks = rawAsks
    .sort((a, b) => parseFloat(b.px) - parseFloat(a.px))
    .slice(0, 20)
    .reverse()
    .map(({ px, sz }) => ({
      price: parseFloat(px),
      size: parseFloat(sz),
      total: parseFloat(px) * parseFloat(sz),
    }));

  let bidTotal = 0;
  const bids = rawBids
    .sort((a, b) => parseFloat(b.px) - parseFloat(a.px))
    .slice(0, 20)
    .map(({ px, sz }) => {
      bidTotal += parseFloat(px) * parseFloat(sz);
      return {
        price: parseFloat(px),
        size: parseFloat(sz),
        total: bidTotal,
      };
    });

  const bestAsk = asks[0]?.price || 0;
  const bestBid = bids[0]?.price || 0;
  const spread = bestAsk - bestBid;
  const spreadPercent = bestAsk > 0 ? (spread / bestAsk) * 100 : 0;

  // Cumulative ask totals
  let askTotal = 0;
  const fixedAsks = [...asks].reverse().map(a => {
    askTotal += a.price * a.size;
    return { ...a, total: askTotal };
  }).reverse();

  return { asks: fixedAsks, bids, spread, spreadPercent };
}

export function parseRecentTrades(data: any[]): RecentTrade[] {
  return data.slice(0, 50).map((t: any) => ({
    price: parseFloat(t.px || 0),
    size: parseFloat(t.sz || 0),
    time: new Date(t.time || Date.now()).toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
    side: t.side === 'B' ? 'buy' : 'sell',
  }));
}

export async function fetchFundingHistory(coin: string): Promise<any[]> {
  const res = await fetch(`${API_URL}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'fundingHistory', coin, startTime: 0, endTime: 9999999999999 }),
  });
  if (!res.ok) throw new Error('Failed to fetch funding history');
  return res.json();
}

export async function fetchPredictedFundings(): Promise<Record<string, any>> {
  const res = await fetch(`${API_URL}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'predictedFundings' }),
  });
  if (!res.ok) throw new Error('Failed to fetch predicted fundings');
  const arr = await res.json();
  // Convert array of [coin, data] pairs to object
  const map: Record<string, any> = {};
  for (const [coin, data] of arr) {
    map[coin] = data;
  }
  return map;
}

export function parseCandles(data: any[]): Candle[] {
  return data.map((c: any) => ({
    time: Math.floor((c.t || c.time || 0) / 1000),
    open: parseFloat(c.o || c.open || 0),
    high: parseFloat(c.h || c.high || 0),
    low: parseFloat(c.l || c.low || 0),
    close: parseFloat(c.c || c.close || 0),
    volume: parseFloat(c.v || c.volume || 0),
  }));
}
