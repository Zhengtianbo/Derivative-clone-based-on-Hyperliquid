import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { OrderType, OrderSide } from '@/types';
import { useWallet } from '@/hooks/useWallet';
import { useLanguage } from '@/hooks/useLanguage';
import { isProCoin } from '@/lib/proCoins';
import MarginModeModal from './MarginModeModal';
import LeverageModal from './LeverageModal';

interface Props {
  symbol: string;
  onTogglePro: () => void;
}

export default function OrderForm({ symbol, onTogglePro }: Props) {
  const [orderType, setOrderType] = useState<OrderType>('market');
  const [side, setSide] = useState<OrderSide>('buy');
  const [size, setSize] = useState('');
  const [marginMode] = useState('Cross');
  const [leverage, setLeverage] = useState('10x');
  const [showMargin, setShowMargin] = useState(false);
  const [showLeverage, setShowLeverage] = useState(false);
  const { wallet, setShowModal } = useWallet();
  const { t } = useLanguage();
  const isBuy = side === 'buy';

  const handleOrderTypeChange = (type: OrderType) => {
    if (type === 'pro') {
      onTogglePro();
    } else {
      setOrderType(type);
    }
  };

  return (
    <div className="w-full flex flex-col p-4 gap-3 shrink-0" style={{ background: '#151A20' }}>
      {/* Margin / Leverage / Unified - evenly spaced */}
      <div className="flex gap-3">
        <button onClick={() => setShowMargin(true)} className="flex-1 flex items-center justify-center gap-1.5 h-[34px] text-[13px] rounded-lg text-white transition-colors duration-75 hover:brightness-110" style={{ background: '#1C2229' }}>
          {marginMode}
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <button onClick={() => setShowLeverage(true)} className="flex-1 flex items-center justify-center gap-1.5 h-[34px] text-[13px] rounded-lg text-white transition-colors duration-75 hover:brightness-110" style={{ background: '#1C2229' }}>
          {leverage}
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <button className="flex-1 flex items-center justify-center gap-1.5 h-[34px] text-[13px] rounded-lg text-white transition-colors duration-75 hover:brightness-110" style={{ background: '#1C2229' }}>
          Unified
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 5L6 8L9 5" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>

      {/* Order type tabs */}
      <div className="flex rounded-lg overflow-hidden" style={{ background: '#0B0E11' }}>
        {(['market', 'limit', ...(isProCoin(symbol) ? ['pro'] : [])] as OrderType[]).map((type) => (
          <button key={type} onClick={() => handleOrderTypeChange(type)}
            className="flex-1 h-[36px] text-[13px] capitalize relative transition-colors duration-75"
            style={{ background: orderType === type ? '#232B35' : 'transparent', color: orderType === type ? '#FFFFFF' : '#9CA3AF' }}>
            {type === 'market' && <span className="absolute left-2.5 top-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full" style={{ background: '#3DDBB3' }} />}
            {type === 'market' ? t('market') : type === 'limit' ? t('limit') : t('pro')}
          </button>
        ))}
      </div>

      {/* Buy/Long - Sell/Short */}
      <div className="flex rounded-lg overflow-hidden">
        <button onClick={() => setSide('buy')}
          className="flex-1 h-[40px] text-[14px] font-semibold transition-colors duration-75"
          style={{ background: isBuy ? 'rgba(61, 219, 179, 0.12)' : '#0B0E11', color: isBuy ? '#3DDBB3' : '#9CA3AF' }}>
          {t('buyLong')}
        </button>
        <div className="w-px shrink-0" style={{ background: '#1E2329' }} />
        <button onClick={() => setSide('sell')}
          className="flex-1 h-[40px] text-[14px] font-semibold transition-colors duration-75"
          style={{ background: !isBuy ? 'rgba(239, 68, 68, 0.12)' : '#0B0E11', color: !isBuy ? '#EF4444' : '#9CA3AF' }}>
          {t('sellShort')}
        </button>
      </div>

      {/* Available info */}
      <div className="space-y-2">
        <div className="flex justify-between text-[13px]" style={{ color: '#9CA3AF' }}>
          <span>{t('available')}</span>
          <span className="font-mono-data">0.00 USDC</span>
        </div>
        <div className="flex justify-between text-[13px]" style={{ color: '#9CA3AF' }}>
          <span>{t('position')}</span>
          <span className="font-mono-data">0.00 {symbol}</span>
        </div>
      </div>

      {/* Size input */}
      <div>
        <div className="flex justify-between mb-2">
          <span className="text-[13px]" style={{ color: '#9CA3AF' }}>{t('size')}</span>
          <span className="text-[12px]" style={{ color: '#6B7280' }}>{symbol}</span>
        </div>
        <input type="text" placeholder="0" value={size} onChange={(e) => setSize(e.target.value.replace(/[^0-9.]/g, ''))}
          className="w-full h-[40px] px-3 text-[15px] text-white font-mono-data rounded-lg outline-none transition-all duration-75"
          style={{ background: '#1A1F26', border: '1px solid #1E2329' }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#3DDBB3'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = '#1E2329'; }} />
        {/* Slider track */}
        <div className="flex items-center mt-2.5 px-1">
          <div className="flex-1 h-[3px] rounded-full relative" style={{ background: '#1C2229' }}>
            <div className="h-full rounded-full absolute left-0 top-0" style={{ background: '#3DDBB3', width: '0%' }} />
          </div>
        </div>
        <div className="flex justify-between mt-2 px-1">
          {[0, 25, 50, 75, 100].map((pct) => (
            <button key={pct} className="w-[6px] h-[6px] rounded-full" style={{ background: '#1C2229' }} />
          ))}
        </div>
      </div>

      {/* Reduce Only */}
      <div className="flex items-center gap-2.5 py-1">
        <div className="w-4 h-4 rounded border flex items-center justify-center cursor-pointer" style={{ borderColor: '#1E2329', background: '#1A1F26' }} />
        <span className="text-[13px] cursor-pointer select-none" style={{ color: '#6B7280' }}>{t('reduceOnly')}</span>
      </div>

      {/* TP/SL */}
      <button className="flex items-center gap-2 text-[13px] py-1" style={{ color: '#6B7280' }}>
        <Plus size={14} /> {t('tpSl')}
      </button>

      {/* Connect button */}
      <button onClick={wallet.connected ? undefined : () => setShowModal(true)}
        className="w-full h-[48px] rounded-lg text-[15px] font-semibold transition-all duration-75"
        style={{ background: isBuy ? '#3DDBB3' : '#EF4444', color: isBuy ? '#0B0E11' : '#FFFFFF' }}
        onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.08)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
        onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.98)'; }}
        onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}>
        {wallet.connected ? (isBuy ? t('buyLong') : t('sellShort')) : t('connect')}
      </button>

      {/* Info rows */}
      <div className="space-y-1.5 pt-1">
        {[
          [t('liquidation'), 'N/A'],
          [t('orderValue'), 'N/A'],
          [t('marginReq'), 'N/A'],
          [t('slippage'), 'Est: 0% / Max: 8.00%'],
          [t('fees'), '0.0450% / 0.0150%'],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between text-[12px]">
            <span style={{ color: '#6B7280' }}>{label}</span>
            <span className="font-mono-data" style={{ color: '#6B7280' }}>{value}</span>
          </div>
        ))}
      </div>

      <div className="text-right pt-1">
        <button className="text-[12px]" style={{ color: '#3DDBB3' }}>{t('viewFeeSchedule')}</button>
      </div>

      {/* Modals */}
      {showMargin && <MarginModeModal symbol={symbol} onClose={() => setShowMargin(false)} onConnect={() => { setShowMargin(false); setShowModal(true); }} />}
      {showLeverage && <LeverageModal symbol={symbol} current={leverage} onClose={() => setShowLeverage(false)} onSelect={setLeverage} />}
    </div>
  );
}