import { useState, useEffect, useRef } from 'react';
import { Search, Star } from 'lucide-react';
import type { Market } from '@/types';
import { isProCoin, getProCoinIcon } from '@/lib/proCoins';

interface SymbolPickerProps {
  markets: Market[];
  selectedSymbol: string;
  onSelect: (symbol: string) => void;
  onClose: () => void;
  isProMode?: boolean;
}

const CATEGORIES = ['All', 'Perps', 'Spot', 'Crypto', 'Tradfi', 'HIP-3', 'Trending', 'Pre-launch'];

export default function SymbolPicker({ markets, selectedSymbol, onSelect, onClose, isProMode }: SymbolPickerProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filtered = markets.filter((m) => {
    const matchSearch = m.symbol.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' ? true :
      category === 'Perps' ? !m.symbol.includes('/') :
      category === 'Spot' ? m.symbol.includes('/') :
      true;
    const matchPro = isProMode ? isProCoin(m.symbol) : true;
    return matchSearch && matchCat && matchPro;
  });

  function CoinLogo({ symbol }: { symbol: string }) {
    const iconUrl = getProCoinIcon(symbol);
    if (iconUrl) {
      return <img src={iconUrl} alt={symbol} className="w-4 h-4 rounded-full shrink-0" />;
    }
    const color = isProCoin(symbol) ? '#3DDBB3' : '#F0B90B';
    return (
      <div className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold shrink-0" style={{ background: '#1C2229', color }}>
        {symbol.charAt(0)}
      </div>
    );
  }

  return (
    <div className="absolute top-[40px] left-0 w-[480px] flex flex-col border z-50" style={{ background: '#151A20', borderColor: '#1E2329', height: 'calc(100% - 40px)' }}>
      {/* Search row */}
      <div className="flex items-center gap-2 p-2" style={{ borderBottom: '1px solid #1E2329' }}>
        <div className="relative flex-1">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: '#6B7280' }} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-[28px] pl-7 pr-2 rounded text-xs text-white placeholder-[#6B7280] outline-none"
            style={{ background: '#1A1F26', border: '1px solid #1E2329', fontSize: '12px' }}
          />
        </div>
        <button className="px-3 h-[28px] text-[11px] rounded font-medium" style={{ background: '#3DDBB3', color: '#0B0E11' }}>Strict</button>
        <button className="px-3 h-[28px] text-[11px] rounded" style={{ background: '#1C2229', color: '#9CA3AF' }}>All</button>
      </div>

      {/* Category tabs */}
      <div className="flex px-2 gap-1 overflow-x-auto scrollbar-thin" style={{ borderBottom: '1px solid #1E2329' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className="px-2 py-1.5 text-[11px] whitespace-nowrap transition-colors duration-75"
            style={{ color: category === cat ? '#FFFFFF' : '#9CA3AF' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Header */}
      <div className="grid grid-cols-[1fr_80px_90px_80px_80px_90px] px-3 py-1" style={{ borderBottom: '1px solid #1E2329' }}>
        {['Symbol', 'Last Price', '24h Change', '8h Funding', 'Volume', 'Open Interest'].map((h) => (
          <span key={h} className="text-[10px] font-mono-data" style={{ color: '#6B7280' }}>{h}</span>
        ))}
      </div>

      {/* Market list */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {filtered.map((market) => {
          const isActive = market.symbol === selectedSymbol;
          const isPositive = market.change24h >= 0;
          return (
            <div
              key={market.symbol}
              onClick={() => { onSelect(market.symbol); onClose(); }}
              className="grid grid-cols-[1fr_80px_90px_80px_80px_90px] px-3 items-center cursor-pointer transition-colors duration-75"
              style={{ background: isActive ? '#232B35' : 'transparent', height: '36px' }}
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = '#1C2229'; }}
              onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
            >
              <div className="flex items-center gap-1.5">
                <Star size={10} style={{ color: '#6B7280' }} />
                <CoinLogo symbol={market.symbol} />
                <span className="text-[12px] text-white font-medium">{market.symbol}-USDC</span>
                <span className="text-[9px] px-1 rounded" style={{ background: '#1C2229', color: '#9CA3AF' }}>
                  {market.symbol.includes('/') ? 'SPOT' : '10x'}
                </span>
              </div>
              <span className="text-[11px] font-mono-data text-white">
                {market.price.toLocaleString(undefined, { maximumFractionDigits: market.price < 10 ? 4 : market.price < 1000 ? 2 : 1 })}
              </span>
              <span className={`text-[11px] font-mono-data ${isPositive ? 'text-[#3DDBB3]' : 'text-[#EF4444]'}`}>
                {isPositive ? '+' : ''}{market.change24h.toFixed(2)}%
              </span>
              <span className="text-[11px] font-mono-data" style={{ color: '#3DDBB3' }}>
                {(market.fundingRate * 100).toFixed(4)}%
              </span>
              <span className="text-[11px] font-mono-data text-white">${formatVol(market.volume24h)}</span>
              <span className="text-[11px] font-mono-data text-white">${formatVol(market.openInterest)}</span>
            </div>
          );
        })}
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="flex items-center gap-3 px-3 py-1.5" style={{ borderTop: '1px solid #1E2329', background: '#0B0E11' }}>
        <span className="text-[10px]" style={{ color: '#6B7280' }}><kbd className="px-1 rounded text-[9px]" style={{ background: '#1C2229' }}>&#8984;K</kbd> Open</span>
        <span className="text-[10px]" style={{ color: '#6B7280' }}><kbd className="px-1 rounded text-[9px]" style={{ background: '#1C2229' }}>&#8597;</kbd> Navigate</span>
        <span className="text-[10px]" style={{ color: '#6B7280' }}><kbd className="px-1 rounded text-[9px]" style={{ background: '#1C2229' }}>Enter</kbd> Select</span>
        <span className="text-[10px]" style={{ color: '#6B7280' }}><kbd className="px-1 rounded text-[9px]" style={{ background: '#1C2229' }}>&#8984;S</kbd> Favorite</span>
        <span className="text-[10px]" style={{ color: '#6B7280' }}><kbd className="px-1 rounded text-[9px]" style={{ background: '#1C2229' }}>Esc</kbd> Close</span>
      </div>
    </div>
  );
}

function formatVol(v: number): string {
  if (v >= 1e9) return `${(v / 1e9).toFixed(1)}B`;
  if (v >= 1e6) return `${(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(1)}K`;
  return v.toFixed(0);
}
