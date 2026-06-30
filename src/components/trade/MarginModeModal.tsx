import { X } from 'lucide-react';
import { useState } from 'react';

interface MarginModeModalProps {
  symbol: string;
  onClose: () => void;
  onConnect: () => void;
}

export default function MarginModeModal({ symbol, onClose, onConnect }: MarginModeModalProps) {
  const [selected, setSelected] = useState<'cross' | 'isolated'>('cross');

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', zIndex: 100 }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[440px] rounded-xl p-5 flex flex-col gap-3"
        style={{ background: '#151A20', border: '1px solid #1E2329', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 transition-colors duration-75" style={{ color: '#6B7280' }}>
          <X size={16} />
        </button>

        {/* Title */}
        <h2 className="text-[15px] font-medium text-white text-center mb-1">{symbol}-USDC Margin Mode</h2>

        {/* Cross option */}
        <button
          onClick={() => setSelected('cross')}
          className="text-left p-4 rounded-lg border transition-all duration-100"
          style={{
            borderColor: selected === 'cross' ? '#3DDBB3' : '#1E2329',
            background: selected === 'cross' ? '#232B35' : '#1C2229',
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-4 h-4 rounded-sm border flex items-center justify-center shrink-0"
              style={{
                borderColor: selected === 'cross' ? '#3DDBB3' : '#1E2329',
                background: selected === 'cross' ? '#3DDBB3' : 'transparent',
              }}
            >
              {selected === 'cross' && (
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6L5 9L10 3" stroke="#0B0E11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              )}
            </div>
            <span className="text-[13px] font-medium text-white">Cross</span>
          </div>
          <p className="text-[11px] leading-4" style={{ color: '#9CA3AF' }}>
            All cross positions share the same cross margin as collateral. In the event of liquidation, your cross margin balance and any remaining open positions under assets in this mode may be forfeited.
          </p>
        </button>

        {/* Isolated option */}
        <button
          onClick={() => setSelected('isolated')}
          className="text-left p-4 rounded-lg border transition-all duration-100"
          style={{
            borderColor: selected === 'isolated' ? '#3DDBB3' : '#1E2329',
            background: selected === 'isolated' ? '#232B35' : '#1C2229',
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-4 h-4 rounded-sm border flex items-center justify-center shrink-0"
              style={{
                borderColor: selected === 'isolated' ? '#3DDBB3' : '#1E2329',
                background: selected === 'isolated' ? '#3DDBB3' : 'transparent',
              }}
            >
              {selected === 'isolated' && (
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6L5 9L10 3" stroke="#0B0E11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              )}
            </div>
            <span className="text-[13px] font-medium text-white">Isolated</span>
          </div>
          <p className="text-[11px] leading-4" style={{ color: '#9CA3AF' }}>
            Manage your risk on individual positions by restricting the amount of margin allocated to each. If the margin ratio of an isolated position reaches 100%, the position will be liquidated. Margin can be added or removed to individual positions in this mode.
          </p>
        </button>

        {/* Connect button */}
        <button
          onClick={onConnect}
          className="w-full h-[40px] rounded-lg text-[13px] font-medium mt-1 transition-all duration-75"
          style={{ background: '#3DDBB3', color: '#0B0E11' }}
          onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.08)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
        >
          Connect
        </button>
      </div>
    </div>
  );
}
