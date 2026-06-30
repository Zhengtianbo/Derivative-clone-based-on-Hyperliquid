import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, TrendingDown, Clock, Zap, ArrowLeft, X } from 'lucide-react';
import type { ProDuration, ProDirection, ProTrade } from '@/hooks/useProMode';

interface Props {
  symbol: string;
  balance: number;
  activeTrades: ProTrade[];
  completedTrades: ProTrade[];
  toast: string | null;
  onPlaceTrade: (amount: number, duration: ProDuration, direction: ProDirection) => ProTrade | null;
  onExitPro: () => void;
  onClearToast: () => void;
}

const DURATIONS: { value: ProDuration; label: string }[] = [
  { value: 30, label: '30S' },
  { value: 60, label: '60S' },
  { value: 120, label: '120S' },
];

export default function BinaryOrderForm({ symbol, balance, activeTrades, completedTrades, toast, onPlaceTrade, onExitPro, onClearToast }: Props) {
  const [amount, setAmount] = useState('100');
  const [duration, setDuration] = useState<ProDuration>(60);
  const [countdown, setCountdown] = useState(0);
  const hasActive = activeTrades.length > 0;
  const activeTrade = hasActive ? activeTrades[0] : null;

  // Countdown timer
  useEffect(() => {
    if (!hasActive) { setCountdown(0); return; }
    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((activeTrades[0].endTime - Date.now()) / 1000));
      setCountdown(remaining);
    }, 100);
    return () => clearInterval(interval);
  }, [hasActive, activeTrades]);

  const handleTrade = useCallback((direction: ProDirection) => {
    if (hasActive) return;
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0 || amt > balance) return;
    onPlaceTrade(amt, duration, direction);
  }, [hasActive, amount, duration, balance, onPlaceTrade]);

  const quickAmounts = [50, 100, 500, 1000, 5000];
  const btnDisabled = hasActive;
  const btnOpacity = hasActive ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer';

  return (
    <div className="w-full flex flex-col h-full" style={{ background: '#151A20' }}>
      {/* Toast */}
      {toast && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg text-[13px] text-white flex items-center gap-2" style={{ background: '#EF4444' }}>
          {toast}
          <button onClick={onClearToast}><X size={14} /></button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 shrink-0" style={{ borderBottom: '1px solid #1E2329', background: '#1A1F26' }}>
        <button onClick={onExitPro} className="flex items-center gap-1 text-[11px] transition-colors duration-75 mr-1" style={{ color: '#6B7280' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#6B7280'; }}>
          <ArrowLeft size={12} />
          Back
        </button>
        <Zap size={14} style={{ color: '#3DDBB3' }} />
        <span className="text-[13px] font-semibold" style={{ color: '#3DDBB3' }}>Pro Trade</span>
        <span className="text-[10px] px-1.5 py-0.5 rounded ml-auto" style={{ background: '#1C2229', color: '#9CA3AF' }}>
          {symbol}-USDC
        </span>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {/* Balance */}
        <div className="px-4 py-3" style={{ borderBottom: '1px solid #1E2329' }}>
          <div className="flex justify-between items-center">
            <span className="text-[12px]" style={{ color: '#9CA3AF' }}>Available Balance</span>
            <span className="text-[16px] font-semibold font-mono-data" style={{ color: '#3DDBB3' }}>
              ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Duration selector */}
        <div className="px-4 py-3" style={{ borderBottom: '1px solid #1E2329' }}>
          <div className="flex items-center gap-2 mb-3">
            <Clock size={12} style={{ color: '#9CA3AF' }} />
            <span className="text-[12px]" style={{ color: '#9CA3AF' }}>Expiry Time</span>
          </div>
          <div className="flex gap-2">
            {DURATIONS.map((d) => (
              <button
                key={d.value}
                onClick={() => !hasActive && setDuration(d.value)}
                disabled={hasActive}
                className={`flex-1 h-[40px] rounded-lg text-[14px] font-semibold font-mono-data transition-all duration-75 ${hasActive ? 'opacity-40 cursor-not-allowed' : ''}`}
                style={{
                  background: duration === d.value ? '#3DDBB3' : '#1C2229',
                  color: duration === d.value ? '#0B0E11' : '#9CA3AF',
                }}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Amount input */}
        <div className="px-4 py-3" style={{ borderBottom: '1px solid #1E2329' }}>
          <div className="flex justify-between mb-2">
            <span className="text-[12px]" style={{ color: '#9CA3AF' }}>Trade Amount (USDC)</span>
          </div>
          <input
            type="text"
            value={amount}
            onChange={(e) => !hasActive && setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
            disabled={hasActive}
            className={`w-full h-[44px] px-3 text-[18px] text-white font-mono-data rounded-lg outline-none transition-all duration-75 ${hasActive ? 'opacity-40 cursor-not-allowed' : ''}`}
            style={{ background: '#1A1F26', border: '1px solid #1E2329' }}
            onFocus={(e) => { e.currentTarget.style.borderColor = '#3DDBB3'; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = '#1E2329'; }}
          />
          <div className="flex gap-2 mt-2">
            {quickAmounts.map((a) => (
              <button
                key={a}
                onClick={() => !hasActive && setAmount(a.toString())}
                disabled={hasActive}
                className={`flex-1 h-[28px] rounded text-[11px] font-mono-data transition-colors duration-75 ${hasActive ? 'opacity-40 cursor-not-allowed' : ''}`}
                style={{
                  background: amount === a.toString() ? '#232B35' : '#1C2229',
                  color: amount === a.toString() ? '#FFFFFF' : '#6B7280',
                }}
              >
                ${a}
              </button>
            ))}
          </div>
        </div>

        {/* Direction buttons */}
        <div className="px-4 py-3" style={{ borderBottom: '1px solid #1E2329' }}>
          <div className="flex gap-2">
            <button
              onClick={() => handleTrade('up')}
              disabled={btnDisabled}
              className={`flex-1 h-[52px] rounded-lg text-[14px] font-semibold transition-all duration-75 flex items-center justify-center gap-2 ${btnOpacity}`}
              style={{ background: '#3DDBB3', color: '#0B0E11' }}
              onMouseEnter={(e) => { if (!hasActive) e.currentTarget.style.filter = 'brightness(1.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
              onMouseDown={(e) => { if (!hasActive) e.currentTarget.style.transform = 'scale(0.98)'; }}
              onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              <TrendingUp size={16} />
              Buy Up
            </button>
            <button
              onClick={() => handleTrade('down')}
              disabled={btnDisabled}
              className={`flex-1 h-[52px] rounded-lg text-[14px] font-semibold transition-all duration-75 flex items-center justify-center gap-2 ${btnOpacity}`}
              style={{ background: '#EF4444', color: '#FFFFFF' }}
              onMouseEnter={(e) => { if (!hasActive) e.currentTarget.style.filter = 'brightness(1.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
              onMouseDown={(e) => { if (!hasActive) e.currentTarget.style.transform = 'scale(0.98)'; }}
              onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              <TrendingDown size={16} />
              Buy Down
            </button>
          </div>
          <div className="text-center mt-2 text-[11px]" style={{ color: '#6B7280' }}>
            {hasActive ? 'Trade in progress...' : 'Payout: 85-95% return on win'}
          </div>
        </div>

        {/* Active trade */}
        {activeTrade && (
          <div className="px-4 py-3" style={{ borderBottom: '1px solid #1E2329' }}>
            <div className="text-[12px] font-medium mb-2" style={{ color: '#9CA3AF' }}>Active Trade</div>
            <div className="rounded-lg p-3" style={{ background: '#1A1F26', border: '1px solid #1E2329' }}>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  {activeTrade.direction === 'up' ? (
                    <TrendingUp size={14} style={{ color: '#3DDBB3' }} />
                  ) : (
                    <TrendingDown size={14} style={{ color: '#EF4444' }} />
                  )}
                  <span className={`text-[13px] font-medium ${activeTrade.direction === 'up' ? 'text-[#3DDBB3]' : 'text-[#EF4444]'}`}>
                    {activeTrade.direction === 'up' ? 'Buy Up' : 'Buy Down'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={12} style={{ color: '#3DDBB3' }} />
                  <span className="text-[18px] font-mono-data font-bold" style={{ color: '#3DDBB3' }}>
                    {countdown}s
                  </span>
                </div>
              </div>
              <div className="flex justify-between text-[12px] mb-1">
                <span style={{ color: '#9CA3AF' }}>Amount</span>
                <span className="font-mono-data text-white">${activeTrade.amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[12px] mb-1">
                <span style={{ color: '#9CA3AF' }}>Entry</span>
                <span className="font-mono-data" style={{ color: '#9CA3AF' }}>{activeTrade.entryPrice.toFixed(1)}</span>
              </div>
              <div className="flex justify-between text-[12px]">
                <span style={{ color: '#9CA3AF' }}>Duration</span>
                <span className="font-mono-data" style={{ color: '#9CA3AF' }}>{activeTrade.duration}S</span>
              </div>
              {/* Progress bar */}
              <div className="w-full h-[3px] rounded-full mt-2 relative" style={{ background: '#1C2229' }}>
                <div 
                  className="h-full rounded-full transition-all duration-100"
                  style={{ 
                    background: activeTrade.direction === 'up' ? '#3DDBB3' : '#EF4444', 
                    width: `${((activeTrade.duration - countdown) / activeTrade.duration) * 100}%` 
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Recent results */}
        {completedTrades.length > 0 && (
          <div className="px-4 py-3">
            <div className="text-[12px] font-medium mb-2" style={{ color: '#9CA3AF' }}>Recent Results</div>
            <div className="space-y-1.5 max-h-[160px] overflow-y-auto scrollbar-thin">
              {completedTrades.slice(0, 20).map((trade) => (
                <div key={trade.id} className="flex justify-between items-center py-1">
                  <div className="flex items-center gap-1.5">
                    {trade.direction === 'up' ? (
                      <TrendingUp size={10} style={{ color: trade.result === 'win' ? '#3DDBB3' : '#EF4444' }} />
                    ) : (
                      <TrendingDown size={10} style={{ color: trade.result === 'win' ? '#3DDBB3' : '#EF4444' }} />
                    )}
                    <span className="text-[11px]" style={{ color: '#9CA3AF' }}>${trade.amount.toFixed(0)}</span>
                    <span className="text-[10px]" style={{ color: '#6B7280' }}>{trade.duration}S</span>
                  </div>
                  <span className={`text-[12px] font-mono-data font-medium ${(trade.profitPercent || 0) >= 0 ? 'text-[#3DDBB3]' : 'text-[#EF4444]'}`}>
                    {(trade.profitPercent || 0) >= 0 ? '+' : ''}{(trade.profitPercent || 0).toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
