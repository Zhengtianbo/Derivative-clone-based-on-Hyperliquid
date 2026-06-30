import { useEffect, useRef, useMemo, useState } from 'react';
import { createChart, CandlestickSeries, HistogramSeries } from 'lightweight-charts';
import type { IChartApi, ISeriesApi } from 'lightweight-charts';
import type { TimeFrame, Candle } from '@/types';
import type { TradeMarker } from '@/hooks/useProMode';
import { useCandles } from '@/hooks/useCandles';
import { useLanguage } from '@/hooks/useLanguage';

interface Props {
  symbol: string;
  timeframe: TimeFrame;
  onTimeframeChange: (tf: TimeFrame) => void;
  isProMode?: boolean;
  proCandles?: Candle[];
  markers?: TradeMarker[];
}

const TF_BUTTONS: { label: string; value: TimeFrame }[] = [
  { label: '5m', value: '5m' },
  { label: '15m', value: '15m' },
  { label: '1h', value: '1h' },
  { label: '4h', value: '4h' },
  { label: 'D', value: 'D' },
  { label: 'W', value: 'W' },
];

const C_UP = '#3DDBB3';
const C_DOWN = '#EF4444';
const VOL_UP = 'rgba(61, 219, 179, 0.35)';
const VOL_DOWN = 'rgba(239, 68, 68, 0.35)';

interface MPos { left: number; top: number; type: 'B' | 'S' }

export default function TradingChart({ symbol, timeframe, onTimeframeChange, isProMode, proCandles, markers }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volumeRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const { candles: apiCandles, loading: apiLoading } = useCandles(symbol, timeframe);
  const { t } = useLanguage();
  const [mPos, setMPos] = useState<MPos[]>([]);

  const candles = isProMode ? (proCandles || []) : apiCandles;
  const loading = !isProMode && apiLoading;

  const ohlc = useMemo(() => {
    if (candles.length === 0) return null;
    const last = candles[candles.length - 1];
    const prev = candles.length > 1 ? candles[candles.length - 2] : last;
    const change = last.close - prev.close;
    const changePercent = prev.close > 0 ? (change / prev.close) * 100 : 0;
    return { open: last.open, high: last.high, low: last.low, close: last.close, change, changePercent };
  }, [candles]);

  // Init chart once
  useEffect(() => {
    if (!containerRef.current || chartRef.current) return;
    const c = createChart(containerRef.current, {
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
      layout: { background: { color: '#0B0E11' }, textColor: '#6B7280', fontSize: 11 },
      grid: { vertLines: { color: '#151920', style: 2 }, horzLines: { color: '#151920', style: 2 } },
      crosshair: { mode: 1, vertLine: { color: '#3DDBB3', width: 1, style: 2, labelBackgroundColor: '#1C2229' }, horzLine: { color: '#3DDBB3', width: 1, style: 2, labelBackgroundColor: '#1C2229' } },
      rightPriceScale: { borderColor: '#1E2329', scaleMargins: { top: 0.08, bottom: 0.25 } },
      timeScale: { borderColor: '#1E2329', timeVisible: true, secondsVisible: false },
      handleScroll: true, handleScale: true,
    });
    const cs = c.addSeries(CandlestickSeries, { upColor: C_UP, downColor: C_DOWN, borderUpColor: C_UP, borderDownColor: C_DOWN, wickUpColor: C_UP, wickDownColor: C_DOWN });
    const vs = c.addSeries(HistogramSeries, { color: C_UP, priceFormat: { type: 'volume' }, priceScaleId: '' });
    vs.priceScale().applyOptions({ scaleMargins: { top: 0.92, bottom: 0 } });
    chartRef.current = c; candleRef.current = cs; volumeRef.current = vs;

    const ro = new ResizeObserver(() => {
      if (containerRef.current && chartRef.current) chartRef.current.applyOptions({ width: containerRef.current.clientWidth, height: containerRef.current.clientHeight });
    });
    ro.observe(containerRef.current);
    return () => { ro.disconnect(); try { c.remove(); } catch {} chartRef.current = null; candleRef.current = null; volumeRef.current = null; };
  }, []);

  // Update data
  useEffect(() => {
    if (!candleRef.current || !volumeRef.current || candles.length === 0) return;
    const cd = candles.map(c => ({ time: c.time as never, open: c.open, high: c.high, low: c.low, close: c.close }));
    const vd = candles.map(c => ({ time: c.time as never, value: c.volume, color: c.close >= c.open ? VOL_UP : VOL_DOWN }));
    candleRef.current.setData(cd);
    volumeRef.current.setData(vd);
  }, [candles]);

  // Fit all data — both Market and Pro mode show full history
  useEffect(() => {
    if (!chartRef.current || candles.length === 0) return;
    try { chartRef.current.timeScale().fitContent(); } catch {}
  }, [isProMode, candles.length]);

  // Markers: B uses entry price, S snaps to nearest K-line close price
  useEffect(() => {
    if (!isProMode || !chartRef.current || !candleRef.current || !markers || !markers.length || !containerRef.current || candles.length === 0) { setMPos([]); return; }
    try {
      const ts = chartRef.current.timeScale();
      const series = candleRef.current;
      const h = containerRef.current.clientHeight || 400;
      const positions: MPos[] = [];

      markers.forEach(m => {
        const price = m.price;
        const x = ts.timeToCoordinate(m.time as never);
        const y = series.priceToCoordinate(price);
        if (x === null || y === null) return;
        const nx = x as number, ny = y as number;
        if (isNaN(nx) || isNaN(ny)) return;
        const top = Math.max(4, Math.min(h - 18, ny + (m.type === 'B' ? 12 : -18)));
        positions.push({ left: nx, top, type: m.type });
      });
      setMPos(positions);
    } catch { setMPos([]); }
  }, [isProMode, markers, candles]);

  const isUp = ohlc ? ohlc.change >= 0 : true;

  return (
    <div className="flex flex-col h-full" style={{ background: '#0B0E11' }}>
      {/* OHLC Header */}
      {ohlc && (
        <div className="flex items-center gap-3 px-3 py-1 shrink-0" style={{ borderBottom: '1px solid #1E2329' }}>
          {isProMode && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: '#3DDBB3', color: '#0B0E11' }}>PRO</span>}
          <span className="text-[13px] font-medium text-white">{symbol}USD</span>
          <span className="text-[11px]" style={{ color: '#6B7280' }}>&#183; {isProMode ? 'Live' : timeframe} &#183; Hyperliquid</span>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#3DDBB3' }} />
          <span className="text-[12px] font-mono-data" style={{ color: '#9CA3AF' }}>
            O <span className="text-white">{ohlc.open.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
            {' '}H <span className="text-white">{ohlc.high.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
            {' '}L <span className="text-white">{ohlc.low.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
            {' '}C <span className="text-white">{ohlc.close.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
          </span>
          <span className={`text-[12px] font-mono-data ${isUp ? 'text-[#3DDBB3]' : 'text-[#EF4444]'}`}>
            {isUp ? '+' : ''}{ohlc.change.toFixed(1)} ({isUp ? '+' : ''}{ohlc.changePercent.toFixed(2)}%)
          </span>
        </div>
      )}
      {/* Toolbar */}
      <div className="flex items-center px-3 py-1.5 gap-1 shrink-0" style={{ borderBottom: '1px solid #1E2329' }}>
        {!isProMode && TF_BUTTONS.map(b => (
          <button key={b.value} onClick={() => onTimeframeChange(b.value)} className="px-2 py-0.5 text-[11px] rounded font-mono-data" style={{ background: timeframe === b.value ? '#232B35' : 'transparent', color: timeframe === b.value ? '#FFF' : '#9CA3AF' }}>{b.label}</button>
        ))}
        {isProMode && <span className="px-2 py-0.5 text-[11px] rounded font-mono-data" style={{ background: '#232B35', color: '#3DDBB3' }}>REAL-TIME TICKS</span>}
        <div className="flex-1" />
        <button className="flex items-center gap-1 px-2 py-0.5 text-[11px]" style={{ color: '#9CA3AF' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L15 8L21 9L17 14L18 20L12 17L6 20L7 14L3 9L9 8L12 2Z"/></svg>
          {t('indicators')}
        </button>
      </div>
      {/* Chart */}
      <div className="flex-1 relative min-h-0" ref={containerRef}>
        {loading && candles.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center z-10" style={{ background: '#0B0E11' }}>
            <div className="w-5 h-5 border-2 rounded-full animate-spin" style={{ borderColor: '#1E2329', borderTopColor: '#3DDBB3' }} />
          </div>
        )}
        {isProMode && mPos.length > 0 && (
          <div className="absolute inset-0 pointer-events-none z-20">
            {mPos.map((p, i) => (
              <div key={i} className="absolute flex items-center justify-center rounded font-bold text-[9px] font-mono" style={{ left: p.left - 7, top: p.top, width: 14, height: 14, background: p.type === 'B' ? C_UP : C_DOWN, color: '#FFF' }}>{p.type}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
