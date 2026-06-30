import { useState } from 'react';
import { Filter } from 'lucide-react';
import type { Position } from '@/types';
import { useFundingHistory } from '@/hooks/useFundingHistory';
import { useLanguage } from '@/hooks/useLanguage';

interface BottomPanelProps {
  positions: Position[];
  symbol: string;
}

function useTabs() {
  const { t } = useLanguage();
  return [
    t('balances'),
    t('positions'),
    'Outcomes',
    t('openOrders'),
    t('twap'),
    t('tradeHistory'),
    t('fundingHistory'),
    t('orderHistory'),
  ];
}

function FundingHistoryTable({ symbol }: { symbol: string }) {
  const { entries, loading } = useFundingHistory(symbol);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: '#1E2329', borderTopColor: '#3DDBB3' }} />
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-[12px]" style={{ color: '#9CA3AF' }}>No funding history</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <table className="w-full">
        <thead className="sticky top-0" style={{ background: '#151A20' }}>
          <tr style={{ borderBottom: '1px solid #1E2329' }}>
            {['Time', 'Coin', 'Funding Rate', 'Premium'].map((h) => (
              <th key={h} className="text-left px-3 py-1 text-[10px] font-normal font-mono-data" style={{ color: '#6B7280' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, i) => {
            const date = new Date(entry.time);
            return (
              <tr key={i} className="hover:bg-[#1C2229] transition-colors duration-50" style={{ borderBottom: '1px solid #1A1E24' }}>
                <td className="px-3 py-[3px] text-[11px] font-mono-data whitespace-nowrap" style={{ color: '#9CA3AF' }}>{date.toLocaleString()}</td>
                <td className="px-3 py-[3px] text-[11px] font-mono-data text-white">{entry.coin}</td>
                <td className={`px-3 py-[3px] text-[11px] font-mono-data ${entry.fundingRate >= 0 ? 'text-[#3DDBB3]' : 'text-[#EF4444]'}`}>{(entry.fundingRate * 100).toFixed(4)}%</td>
                <td className={`px-3 py-[3px] text-[11px] font-mono-data ${entry.premium >= 0 ? 'text-[#3DDBB3]' : 'text-[#EF4444]'}`}>{(entry.premium * 100).toFixed(4)}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function BottomPanel({ positions, symbol }: BottomPanelProps) {
  const TABS = useTabs();
  const [activeIdx, setActiveIdx] = useState(1); // default to Positions (index 1)
  const { t } = useLanguage();

  return (
    <div className="h-full flex flex-col" style={{ background: '#151A20' }}>
      {/* Tab bar */}
      <div className="flex items-center px-3 border-b overflow-x-auto scrollbar-thin" style={{ borderColor: '#1E2329' }}>
        {TABS.map((tab, idx) => (
          <button
            key={tab}
            onClick={() => setActiveIdx(idx)}
            className="relative px-4 py-2 text-[12px] whitespace-nowrap transition-colors duration-75"
            style={{ color: activeIdx === idx ? '#FFFFFF' : '#9CA3AF' }}
          >
            {tab}
            {activeIdx === idx && <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full" style={{ background: '#3DDBB3' }} />}
          </button>
        ))}
        <div className="flex-1 min-w-[20px]" />
        <button className="flex items-center gap-1 px-2 h-[24px] text-[11px] rounded transition-colors duration-75" style={{ color: '#9CA3AF' }}>
          <Filter size={11} />
          {t('filter') || 'Filter'}
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 min-h-0">
        <div className="flex-1 min-w-0 overflow-hidden">
          {activeIdx === 1 && (
            <div className="h-full overflow-auto scrollbar-thin">
              <div className="grid grid-cols-9 px-3 py-2 sticky top-0" style={{ background: '#151A20', borderBottom: '1px solid #1E2329' }}>
                {['Coin', 'Size', 'Position Value', 'Entry Price', 'Mark Price', 'PnL (ROE %)', 'Liq. Price', 'Margin', 'Funding'].map((h) => (
                  <span key={h} className="text-[11px] font-mono-data" style={{ color: '#6B7280' }}>{h}</span>
                ))}
              </div>
              {positions.length === 0 ? (
                <div className="flex items-center justify-center h-32">
                  <div className="px-8 py-5 rounded-lg border border-dashed" style={{ borderColor: '#1E2329' }}>
                    <p className="text-[12px]" style={{ color: '#9CA3AF' }}>No open positions yet</p>
                  </div>
                </div>
              ) : (
                positions.map((pos, i) => {
                  const isLong = pos.size > 0;
                  const pnlPositive = pos.pnl >= 0;
                  return (
                    <div key={i} className="grid grid-cols-9 px-3 py-2 items-center" style={{ borderBottom: '1px solid #1A1E24' }}>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ background: '#1C2229', color: '#9CA3AF' }}>{pos.coin.charAt(0)}</div>
                        <span className="text-[13px] text-white">{pos.coin}</span>
                      </div>
                      <span className={`text-[12px] font-mono-data ${isLong ? 'text-[#3DDBB3]' : 'text-[#EF4444]'}`}>{pos.size.toFixed(4)}</span>
                      <span className="text-[12px] font-mono-data text-white">${pos.positionValue.toFixed(2)}</span>
                      <span className="text-[12px] font-mono-data" style={{ color: '#9CA3AF' }}>${pos.entryPrice.toFixed(2)}</span>
                      <span className="text-[12px] font-mono-data text-white">${pos.markPrice.toFixed(2)}</span>
                      <span className={`text-[12px] font-mono-data ${pnlPositive ? 'text-[#3DDBB3]' : 'text-[#EF4444]'}`}>{pnlPositive ? '+' : ''}${pos.pnl.toFixed(2)} ({pnlPositive ? '+' : ''}{pos.pnlPercent.toFixed(2)}%)</span>
                      <span className="text-[12px] font-mono-data text-[#EF4444]">${pos.liqPrice.toFixed(2)}</span>
                      <span className="text-[12px] font-mono-data" style={{ color: '#9CA3AF' }}>${pos.margin.toFixed(2)}</span>
                      <span className={`text-[12px] font-mono-data ${pos.funding >= 0 ? 'text-[#3DDBB3]' : 'text-[#EF4444]'}`}>{pos.funding >= 0 ? '+' : ''}${pos.funding.toFixed(4)}</span>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeIdx === 6 && <FundingHistoryTable symbol={symbol} />}

          {activeIdx !== 1 && activeIdx !== 6 && (
            <div className="flex items-center justify-center h-full">
              <div className="px-8 py-5 rounded-lg border border-dashed" style={{ borderColor: '#1E2329' }}>
                <p className="text-[12px]" style={{ color: '#9CA3AF' }}>No data available</p>
              </div>
            </div>
          )}
        </div>

        {/* Account equity sidebar */}
        <div className="w-[220px] border-l p-3 flex flex-col gap-2 shrink-0 overflow-y-auto scrollbar-thin" style={{ borderColor: '#1E2329' }}>
          <button className="w-full h-[34px] rounded-lg text-[13px] font-medium transition-all duration-75" style={{ background: '#3DDBB3', color: '#0B0E11' }}
            onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.08)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}>
            {t('deposit')}
          </button>

          <div className="flex gap-1">
            <button className="flex-1 h-[28px] text-[12px] rounded-md transition-colors duration-75 text-white" style={{ background: '#1C2229' }}>{t('perps')}</button>
            <button className="flex-1 h-[28px] text-[12px] rounded-md transition-colors duration-75" style={{ background: '#0B0E11', color: '#6B7280' }}>{t('spot')}</button>
          </div>

          <button className="w-full h-[28px] text-[12px] rounded-md transition-colors duration-75 text-white" style={{ background: '#1C2229' }}>{t('withdraw')}</button>

          <div className="mt-1">
            <div className="text-[12px] mb-1" style={{ color: '#9CA3AF' }}>{t('accountEquity')}</div>
            <div className="text-[18px] font-semibold text-white font-mono-data">$0.00</div>
          </div>

          <div className="flex justify-between text-[12px]">
            <span style={{ color: '#9CA3AF' }}>{t('spot')}</span>
            <span className="text-white font-mono-data">$0.00</span>
          </div>
          <div className="flex justify-between text-[12px]">
            <span style={{ color: '#9CA3AF' }}>{t('perps')}</span>
            <span className="text-white font-mono-data">$0.00</span>
          </div>

          <div className="mt-1 pt-2" style={{ borderTop: '1px solid #1E2329' }}>
            <div className="text-[12px] mb-2" style={{ color: '#9CA3AF' }}>{t('perps')} Overview</div>
            {[
              [t('balance'), '$0.00'],
              [t('unrealizedPnl'), '$0.00'],
              [t('marginRatio'), '0.00%'],
              [t('maintMargin'), '$0.00'],
              [t('leverage'), '0.00x'],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between text-[12px] py-[2px]">
                <span style={{ color: '#9CA3AF' }}>{label}</span>
                <span className="text-white font-mono-data">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
