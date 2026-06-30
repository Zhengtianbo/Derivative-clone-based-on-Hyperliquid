import { useState, useMemo } from 'react';
import { useOrderBook } from '@/hooks/useOrderBook';
import { useRecentTrades } from '@/hooks/useRecentTrades';
import { useLanguage } from '@/hooks/useLanguage';

interface Props {
  symbol: string;
}

export default function OrderBook({ symbol }: Props) {
  const [tab, setTab] = useState<'orderbook' | 'trades'>('orderbook');
  const { orderBook } = useOrderBook(symbol);
  const trades = useRecentTrades(symbol);
  const { t } = useLanguage();

  const maxAsk = useMemo(() => Math.max(...orderBook.asks.map((a) => a.total), 1), [orderBook.asks]);
  const maxBid = useMemo(() => Math.max(...orderBook.bids.map((b) => b.total), 1), [orderBook.bids]);

  return (
    <div className="h-full flex flex-col" style={{ background: '#151A20' }}>
      {/* Tab bar */}
      <div className="flex items-center px-3 py-2 gap-3 shrink-0" style={{ borderBottom: '1px solid #1E2329' }}>
        <div className="flex gap-0">
          {(['orderbook', 'trades'] as const).map((tabKey) => (
            <button key={tabKey} onClick={() => setTab(tabKey)} className="relative px-2 py-1 text-[12px]" style={{ color: tab === tabKey ? '#FFFFFF' : '#9CA3AF' }}>
              {tabKey === 'orderbook' ? t('orderBook') : t('trades')}
              {tab === tabKey && <span className="absolute bottom-0 left-1 right-1 h-[2px] rounded-full" style={{ background: '#3DDBB3' }} />}
            </button>
          ))}
        </div>
        <div className="flex-1" />
        {tab === 'orderbook' && (
          <>
            <button className="flex items-center gap-1 text-[11px]" style={{ color: '#6B7280' }}>1 <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 4L5 7L8 4" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
            <span className="text-[11px] font-mono-data" style={{ color: '#6B7280' }}>{symbol} <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="inline"><path d="M2 4L5 7L8 4" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
          </>
        )}
      </div>

      {tab === 'orderbook' ? (
        <>
          {/* Headers */}
          <div className="grid grid-cols-3 px-3 py-[3px] shrink-0" style={{ borderBottom: '1px solid #1A1E24' }}>
            <span className="text-[11px] font-mono-data" style={{ color: '#6B7280' }}>{t('price')}</span>
            <span className="text-[11px] font-mono-data text-right" style={{ color: '#6B7280' }}>{t('size')} ({symbol})</span>
            <span className="text-[11px] font-mono-data text-right" style={{ color: '#6B7280' }}>{t('total')} ({symbol})</span>
          </div>

          {/* Asks - takes space from top */}
          <div className="shrink-0">
            {[...orderBook.asks].reverse().slice(0, 10).map((ask, i) => {
              const dp = Math.min((ask.total / maxAsk) * 100, 100);
              return (
                <div key={`a-${i}`} className="relative grid grid-cols-3 px-3 py-[3px] items-center">
                  <div className="absolute top-0 right-0 h-full" style={{ width: `${dp}%`, background: 'rgba(239, 68, 68, 0.07)' }} />
                  <span className="relative text-[12px] font-mono-data z-[1]" style={{ color: '#EF4444' }}>{ask.price.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
                  <span className="relative text-[12px] font-mono-data text-right z-[1] text-white">{ask.size.toFixed(5)}</span>
                  <span className="relative text-[12px] font-mono-data text-right z-[1]" style={{ color: '#9CA3AF' }}>{ask.total.toFixed(5)}</span>
                </div>
              );
            })}
          </div>

          {/* Spread */}
          <div className="grid grid-cols-3 px-3 py-[5px] items-center shrink-0 my-[2px]" style={{ background: '#0B0E11', borderTop: '1px solid #1E2329', borderBottom: '1px solid #1E2329' }}>
            <span className="text-[11px] font-medium text-center" style={{ color: '#6B7280' }}>{t('spread')}</span>
            <span className="text-[11px] font-mono-data text-right text-white">{orderBook.spread.toFixed(0)}</span>
            <span className="text-[11px] font-mono-data text-right" style={{ color: '#6B7280' }}>{orderBook.spreadPercent.toFixed(3)}%</span>
          </div>

          {/* Bids - fills remaining */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {orderBook.bids.slice(0, 12).map((bid, i) => {
              const dp = Math.min((bid.total / maxBid) * 100, 100);
              return (
                <div key={`b-${i}`} className="relative grid grid-cols-3 px-3 py-[3px] items-center">
                  <div className="absolute top-0 right-0 h-full" style={{ width: `${dp}%`, background: 'rgba(61, 219, 179, 0.07)' }} />
                  <span className="relative text-[12px] font-mono-data z-[1]" style={{ color: '#3DDBB3' }}>{bid.price.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
                  <span className="relative text-[12px] font-mono-data text-right z-[1] text-white">{bid.size.toFixed(5)}</span>
                  <span className="relative text-[12px] font-mono-data text-right z-[1]" style={{ color: '#9CA3AF' }}>{bid.total.toFixed(5)}</span>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-3 px-3 py-[3px] shrink-0" style={{ borderBottom: '1px solid #1A1E24' }}>
            <span className="text-[11px] font-mono-data" style={{ color: '#6B7280' }}>{t('price')}</span>
            <span className="text-[11px] font-mono-data text-right" style={{ color: '#6B7280' }}>{t('size')} ({symbol})</span>
            <span className="text-[11px] font-mono-data text-right" style={{ color: '#6B7280' }}>{t('time')}</span>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {trades.slice(0, 40).map((t, i) => (
              <div key={`${t.time}-${i}`} className="grid grid-cols-3 px-3 py-[3px] items-center">
                <span className={`text-[12px] font-mono-data ${t.side === 'buy' ? 'text-[#3DDBB3]' : 'text-[#EF4444]'}`}>{t.price.toFixed(3)}</span>
                <span className="text-[12px] font-mono-data text-right text-white">{t.size.toFixed(2)}</span>
                <span className="text-[11px] font-mono-data text-right" style={{ color: '#6B7280' }}>{t.time}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
