import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Market } from '@/types';
import SymbolPicker from './SymbolPicker';
import { useLanguage } from '@/hooks/useLanguage';
import { getProCoinIcon } from '@/lib/proCoins';

interface Props {
  market: Market | undefined;
  markets: Market[];
  selectedSymbol: string;
  onSelectSymbol: (s: string) => void;
  isProMode?: boolean;
}

export default function MarketHeader({ market, markets, selectedSymbol, onSelectSymbol, isProMode }: Props) {
  const [showPicker, setShowPicker] = useState(false);
  const { t } = useLanguage();

  if (!market) {
    return (
      <div className="h-[48px] flex items-center px-4 shrink-0" style={{ background: '#151A20', borderBottom: '1px solid #1E2329' }}>
        <div className="w-24 h-4 rounded animate-pulse" style={{ background: '#1C2229' }} />
      </div>
    );
  }

  const isPositive = market.change24h >= 0;
  const iconUrl = getProCoinIcon(market.symbol);

  return (
    <div className="relative">
      <div className="h-[48px] flex items-center px-4 gap-6 shrink-0 overflow-hidden" style={{ background: '#151A20', borderBottom: '1px solid #1E2329' }}>
        {/* Symbol selector */}
        <button className="flex items-center gap-2 shrink-0 min-w-0" onClick={() => setShowPicker(!showPicker)}>
          {iconUrl ? (
            <img src={iconUrl} alt={market.symbol} className="w-5 h-5 rounded-full shrink-0" />
          ) : (
            <div className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0" style={{ background: '#1C2229', color: '#3DDBB3' }}>
              {market.symbol.charAt(0)}
            </div>
          )}
          <span className="text-[15px] font-semibold text-white">{market.symbol}-USDC</span>
          <ChevronDown size={14} className="transition-transform duration-150" style={{ color: '#6B7280', transform: showPicker ? 'rotate(180deg)' : 'rotate(0deg)' }} />
          <span className="ml-1 px-1.5 py-0.5 rounded text-[11px] font-medium" style={{ background: '#1C2229', color: '#3DDBB3' }}>10x</span>
        </button>

        {/* Stats - generously spaced like original */}
        <div className="flex items-center gap-8">
          <Stat label={t('mark')} value={market.markPrice.toFixed(3)} />
          <Stat label={t('oracle')} value={market.oraclePrice.toFixed(3)} />
          <Stat label={t('change24h')} value={`${isPositive ? '+' : ''}${market.change24h.toFixed(3)} / ${isPositive ? '+' : ''}${market.change24h.toFixed(2)}%`} color={isPositive ? '#3DDBB3' : '#EF4444'} />
          <Stat label={t('volume24h')} value={`$${formatVol(market.volume24h)}`} />
          <Stat label={t('openInterest')} value={`$${formatVol(market.openInterest)}`} />
          <Stat label={`${t('funding')} / Countdown`} value={`${(market.fundingRate * 100).toFixed(4)}%`} />
        </div>
      </div>

      {showPicker && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowPicker(false)} />
          <div className="absolute top-0 left-0 z-50" style={{ height: 'calc(100vh - 48px - 28px)' }}>
            <SymbolPicker markets={markets} selectedSymbol={selectedSymbol} onSelect={(s) => { onSelectSymbol(s); setShowPicker(false); }} onClose={() => setShowPicker(false)} isProMode={isProMode} />
          </div>
        </>
      )}
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex flex-col shrink-0">
      <span className="text-[11px] leading-4" style={{ color: '#6B7280' }}>{label}</span>
      <span className="text-[13px] font-mono-data leading-5" style={{ color: color || '#FFFFFF' }}>{value}</span>
    </div>
  );
}

function formatVol(v: number): string {
  if (v >= 1e9) return `${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `${(v / 1e6).toFixed(2)}M`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(2)}K`;
  return v.toFixed(2);
}
