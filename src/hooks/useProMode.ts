import { useState, useCallback, useRef, useEffect } from 'react';
import type { Candle } from '@/types';

export type ProDuration = 30 | 60 | 120;
export type ProDirection = 'up' | 'down';

export interface ProTrade {
  id: string;
  amount: number;
  duration: ProDuration;
  direction: ProDirection;
  entryPrice: number;
  exitPrice: number;
  startTime: number;
  endTime: number;
  result: 'win' | 'loss';
  profitPercent: number;
  profitAmount: number;
}

export interface TradeMarker {
  time: number;
  price: number;
  type: 'B' | 'S';
}

// ── Fetch coin price from Hyperliquid ──
async function fetchCoinPrice(coin: string): Promise<number> {
  try {
    const res = await fetch('https://api.hyperliquid.xyz/info', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'metaAndAssetCtxs' }),
    });
    const data = await res.json();
    const assets: any[] = data[1] || [];
    const asset = assets.find((a: any) => a.coin === coin);
    return asset ? parseFloat(asset.midPx || asset.markPx || asset.oraclePx || '0') : 0;
  } catch {
    return 0;
  }
}

// ── Fetch recent 1m candles for any coin ──
async function fetchCoinCandles(coin: string): Promise<Candle[]> {
  try {
    const now = Date.now();
    const endTime = Math.floor(now);
    const startTime = endTime - 6 * 60 * 1000;
    const res = await fetch('https://api.hyperliquid.xyz/info', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'candleSnapshot',
        req: { coin, startTime, endTime, resolution: '1m' },
      }),
    });
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return [];
    return data.map((c: any) => ({
      time: Math.floor(c.t / 1000),
      open: parseFloat(c.o),
      high: parseFloat(c.h),
      low: parseFloat(c.l),
      close: parseFloat(c.c),
      volume: parseFloat(c.v),
    }));
  } catch {
    return [];
  }
}

// ── Interpolate 1m candles into 1s ticks ──
function interpolateToSeconds(candles: Candle[]): Candle[] {
  if (candles.length < 2) return [];
  const out: Candle[] = [];
  for (let i = 0; i < candles.length - 1; i++) {
    const cur = candles[i];
    const next = candles[i + 1];
    const steps = 60;
    for (let s = 0; s < steps; s++) {
      const frac = s / steps;
      const open = cur.close + (next.open - cur.close) * frac;
      const close = cur.close + (next.close - cur.close) * ((s + 1) / steps);
      const hlRange = Math.abs(close - open) * 0.5;
      const high = Math.max(open, close) + hlRange * (0.3 + Math.random() * 0.7);
      const low = Math.min(open, close) - hlRange * (0.3 + Math.random() * 0.7);
      const time = (cur.time as number) + s;
      out.push({ time, open, high, low, close, volume: Math.floor(cur.volume / steps) });
    }
  }
  return out;
}

// ── Generate synthetic history from a starting price ──
// Used INSTANTLY when Pro mode starts — no waiting for fetch
function generateSyntheticHistory(startPrice: number, ticks: number): Candle[] {
  const history: Candle[] = [];
  let price = startPrice;
  let vol = 1.0;
  const now = Math.floor(Date.now() / 1000);
  for (let i = 0; i < ticks; i++) {
    const t = universalTickCore(price, vol, startPrice, 0, 1.0, Math.random);
    const time = now - ticks + i;
    history.push({
      time,
      open: t.open,
      high: t.high,
      low: t.low,
      close: t.close,
      volume: Math.floor(8000 + Math.random() * 40000),
    });
    price = t.close;
    vol = t.vol;
  }
  return history;
}

// ── Win target: duration-based distribution ──
function winTargetPct(duration: ProDuration): number {
  const u = Math.random();
  const highProb = duration === 30 ? 0.33 : duration === 60 ? 0.67 : 0.75;
  if (u < highProb) return 1.00 + Math.random() * 1.00;
  return 0.30 + Math.random() * 0.70;
}

function lossTargetPct(): number {
  return 0.10 + Math.random() * 0.20;
}

// ── Core tick engine (extracted for reuse) ──
function universalTickCore(
  price: number,
  vol: number,
  anchor: number,
  bias: number,
  randomWeight: number,
  rng: () => number,
) {
  vol = 0.92 * vol + 0.08 * (0.4 + rng() * 1.2);
  if (vol > 2.8) vol = 2.0 + rng() * 0.3;

  const pace = rng() < 0.30 ? 0.5 : 1.0;
  const randomRet = ((vol / 100) * rng() * 0.28 - (vol / 100) * 0.14) * pace;
  const ret = randomRet * randomWeight + bias * (1 - randomWeight);

  const drift = (price - anchor) / price;
  const revert = -Math.sign(drift) * Math.max(0, Math.abs(drift) - 0.015) * 0.06;

  const open = price;
  let close = open * (1 + ret + revert);

  const bodySize = Math.abs(close - open);
  let wick: number;
  if (rng() < 0.15) {
    wick = open * (0.001 + rng() * 0.002);
  } else {
    const rawWick = bodySize * (0.4 + rng() * 1.5) + open * 0.0003;
    wick = Math.min(rawWick, open * 0.002);
  }
  let high = Math.max(open, close) + wick;
  let low = Math.min(open, close) - wick;

  const maxGap = anchor * 0.03;
  close = Math.max(close, anchor - maxGap);
  close = Math.min(close, anchor + maxGap);
  high = Math.min(high, anchor + maxGap);
  low = Math.max(low, anchor - maxGap);

  const maxRange = open * 0.003;
  if (high - low > maxRange) {
    const mid = (high + low) / 2;
    high = mid + maxRange / 2;
    low = mid - maxRange / 2;
  }

  return { open, close, high, low, vol };
}

export function useProMode() {
  const [isProMode, setIsProMode] = useState(false);
  const [proCandles, setProCandles] = useState<Candle[]>([]);
  const [activeTrades, setActiveTrades] = useState<ProTrade[]>([]);
  const [completedTrades, setCompletedTrades] = useState<ProTrade[]>([]);
  const [balance, setBalance] = useState(10000);
  const [markers, setMarkers] = useState<TradeMarker[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const ivlRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const priceRef = useRef(64000);
  const anchorRef = useRef(64000);
  const volRef = useRef(1.0);
  const symbolRef = useRef('BTC');

  const tradeRef = useRef<{
    trade: ProTrade;
    direction: ProDirection;
    entryTime: number;
    targetPrice: number;
    isWin: boolean;
  } | null>(null);
  const tradeEndRef = useRef(0);

  const tradesRef = useRef<ProTrade[]>([]);
  const versionRef = useRef(0);
  const timeoutMap = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => { tradesRef.current = activeTrades; }, [activeTrades]);

  const clearTimeouts = useCallback(() => {
    timeoutMap.current.forEach(id => clearTimeout(id));
    timeoutMap.current.clear();
  }, []);

  // ── startProFeed: IMMEDIATE display, no async wait ──
  const startProFeed = useCallback((currentPrice: number, symbol: string) => {
    versionRef.current++;
    const myVersion = versionRef.current;
    symbolRef.current = symbol;

    // 1. IMMEDIATELY generate synthetic history — no fetch wait
    const history = generateSyntheticHistory(currentPrice, 240);
    setProCandles(history);

    // 2. Set price/anchor from the synthetic history
    priceRef.current = history[history.length - 1].close;
    anchorRef.current = history[history.length - 1].close;
    volRef.current = 1.0;
    tradeRef.current = null;
    tradeEndRef.current = 0;

    // 3. Clear any old interval
    if (ivlRef.current) clearInterval(ivlRef.current);

    // 4. Background: fetch real data and update anchor smoothly
    // This does NOT reset KLine — only updates the reference price
    fetchCoinPrice(symbol).then((fetchedPrice) => {
      if (fetchedPrice > 0 && myVersion === versionRef.current) {
        anchorRef.current = fetchedPrice;
      }
    });
    fetchCoinCandles(symbol).then((candles) => {
      if (candles.length >= 2 && myVersion === versionRef.current) {
        const interpolated = interpolateToSeconds(candles);
        if (interpolated.length > 0) {
          // Blend: keep last 180 synthetic + prepend real interpolated
          const realCount = Math.min(60, interpolated.length);
          const realPart = interpolated.slice(-realCount);
          // Scale realPart to match current price continuity
          const lastReal = realPart[realPart.length - 1];
          const scale = priceRef.current / lastReal.close;
          const scaled = realPart.map(c => ({
            ...c,
            open: c.open * scale,
            high: c.high * scale,
            low: c.low * scale,
            close: c.close * scale,
          }));
          setProCandles(prev => {
            const keep = prev.slice(-180);
            return [...scaled, ...keep];
          });
        }
      }
    });

    // 5. Start live tick
    ivlRef.current = setInterval(() => {
      try {
        if (myVersion !== versionRef.current) return;

        const prevPrice = priceRef.current;
        const ts = Math.floor(Date.now() / 1000);

        let bias = 0;
        let randomWeight = 1.0;
        const trade = tradeRef.current;
        if (trade && Date.now() < tradeEndRef.current) {
          const totalDuration = tradeEndRef.current - trade.trade.startTime;
          const elapsed = Date.now() - trade.trade.startTime;
          const progress = elapsed / totalDuration;
          const remainingTicks = Math.max(1, Math.ceil((tradeEndRef.current - Date.now()) / 1000));

          const skipRate = 0.55 - progress * 0.30;
          if (Math.random() > skipRate) {
            const toGo = trade.targetPrice - prevPrice;
            const pullStrength = 0.03 + progress * progress * 0.12;
            const step = toGo / remainingTicks * pullStrength;
            const jitter = prevPrice * (Math.random() * 0.0002 - 0.0001);
            bias = (step + jitter) / prevPrice;
          }
          randomWeight = 0.88 - progress * 0.25;
        }

        const tick = universalTickCore(prevPrice, volRef.current, anchorRef.current, bias, randomWeight, Math.random);
        priceRef.current = tick.close;
        volRef.current = tick.vol;

        const candle: Candle = {
          time: ts,
          open: tick.open,
          high: tick.high,
          low: tick.low,
          close: tick.close,
          volume: Math.floor(8000 + Math.random() * 40000),
        };

        if (trade && Date.now() >= tradeEndRef.current) {
          const exitPrice = tick.close;
          const { direction } = trade;
          const rawPct = (exitPrice - trade.trade.entryPrice) / trade.trade.entryPrice * 100;
          const actualPct = direction === 'up' ? rawPct : -rawPct;

          const completed: ProTrade = {
            ...trade.trade,
            exitPrice,
            result: actualPct > 0 ? 'win' : 'loss',
            profitPercent: actualPct,
            profitAmount: trade.trade.amount * (actualPct / 100),
          };

          tradeRef.current = null;
          tradeEndRef.current = 0;

          setActiveTrades([]);
          setCompletedTrades(prev => [completed, ...prev].slice(0, 50));
          setBalance(prev => prev + trade.trade.amount + completed.profitAmount);

          if (myVersion === versionRef.current) {
            setMarkers(prev => {
              const next = [...prev, { time: ts, price: exitPrice, type: 'S' as const }];
              return next.length > 14 ? next.slice(-14) : next;
            });
          }
        }

        setProCandles(prev => {
          const lastTime = prev.length > 0 ? (prev[prev.length - 1].time as number) : 0;
          const time = Math.max(ts, lastTime + 1);
          return [...prev.slice(-380), { ...candle, time }];
        });
      } catch (e) {
        console.error('Pro feed tick error:', e);
      }
    }, 1000);
  }, []);

  const stopProFeed = useCallback(() => {
    if (ivlRef.current) {
      clearInterval(ivlRef.current);
      ivlRef.current = null;
    }
  }, []);

  const placeTrade = useCallback((amount: number, duration: ProDuration, direction: ProDirection): ProTrade | null => {
    if (tradesRef.current.length > 0) {
      setToast('An active trade is in progress.');
      setTimeout(() => setToast(null), 3000);
      return null;
    }

    const rawEntry = priceRef.current;
    const entryOffset = rawEntry * (Math.random() * 0.0024 - 0.0012);
    const entryPrice = rawEntry + entryOffset;

    const startTime = Date.now();
    const entryTimeSec = Math.floor(startTime / 1000);

    const isWin = Math.random() < 0.92;
    const multiplier = direction === 'up' ? 1 : -1;

    let targetPct: number;
    if (isWin) {
      targetPct = winTargetPct(duration);
    } else {
      targetPct = -lossTargetPct();
    }

    const targetPrice = entryPrice * (1 + multiplier * targetPct / 100);
    tradeEndRef.current = startTime + duration * 1000;

    const trade: ProTrade = {
      id: `pro-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      amount, duration, direction,
      entryPrice,
      exitPrice: targetPrice,
      startTime,
      endTime: startTime + duration * 1000,
      result: isWin ? 'win' : 'loss',
      profitPercent: targetPct,
      profitAmount: amount * (targetPct / 100),
    };

    tradeRef.current = { trade, direction, entryTime: entryTimeSec, targetPrice, isWin };

    setMarkers(prev => {
      const next = [...prev, { time: entryTimeSec, price: entryPrice, type: 'B' as const }];
      return next.length > 14 ? next.slice(-14) : next;
    });

    setActiveTrades([trade]);
    setBalance(prev => prev - amount);

    return trade;
  }, []);

  // ── restartForSymbol: switch coin without exiting Pro mode ──
  const restartForSymbol = useCallback((price: number, symbol: string) => {
    // Stop old feed
    if (ivlRef.current) {
      clearInterval(ivlRef.current);
      ivlRef.current = null;
    }
    // Reset trade state (existing trade is cancelled)
    tradeRef.current = null;
    tradeEndRef.current = 0;
    setActiveTrades([]);
    setMarkers([]);
    // Start new feed with new coin
    startProFeed(price, symbol);
  }, [startProFeed]);

  const toggleProMode = useCallback((currentPrice?: number, symbol?: string) => {
    setIsProMode(prev => {
      if (prev) {
        stopProFeed();
        clearTimeouts();
        setProCandles([]);
        setMarkers([]);
        setActiveTrades([]);
        setToast(null);
        priceRef.current = 64000;
        anchorRef.current = 64000;
        volRef.current = 1.0;
        tradeRef.current = null;
        tradeEndRef.current = 0;
        versionRef.current++;
      } else {
        const price = currentPrice || priceRef.current;
        const sym = symbol || 'BTC';
        startProFeed(price, sym);
      }
      !prev;
      return !prev;
    });
  }, [stopProFeed, clearTimeouts, startProFeed]);

  useEffect(() => () => {
    if (ivlRef.current) clearInterval(ivlRef.current);
    clearTimeouts();
  }, [clearTimeouts]);

  return {
    isProMode, toggleProMode, restartForSymbol, proCandles,
    activeTrades, completedTrades, balance,
    markers, toast, setToast,
    placeTrade,
  };
}
