import { useState, useMemo, useEffect } from 'react';
import type { TimeFrame } from '@/types';
import { useMarkets } from '@/hooks/useMarkets';
import { useProMode } from '@/hooks/useProMode';
import { isProCoin } from '@/lib/proCoins';
import MarketHeader from '@/components/trade/MarketHeader';
import TradingChart from '@/components/trade/TradingChart';
import OrderBook from '@/components/trade/OrderBook';
import OrderForm from '@/components/trade/OrderForm';
import BinaryOrderForm from '@/components/trade/BinaryOrderForm';
import BottomPanel from '@/components/trade/BottomPanel';

export default function Trade() {
  const { markets } = useMarkets();
  const [selectedSymbol, setSelectedSymbol] = useState('BTC');
  const [timeframe, setTimeframe] = useState<TimeFrame>('1h');

  const {
    isProMode,
    toggleProMode,
    restartForSymbol,
    proCandles,
    activeTrades,
    completedTrades,
    balance,
    markers,
    toast,
    setToast,
    placeTrade,
  } = useProMode();

  const selectedMarket = useMemo(
    () => markets.find((m) => m.symbol === selectedSymbol),
    [markets, selectedSymbol]
  );

  // Pro mode coin management
  useEffect(() => {
    if (!isProMode) return;
    if (!isProCoin(selectedSymbol)) {
      // Non-Pro coin: exit Pro mode
      toggleProMode();
    } else {
      // Pro coin changed (BTC→ETH etc.): restart feed with new coin
      restartForSymbol(selectedMarket?.price || 0, selectedSymbol);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSymbol]);

  return (
    <div className="flex flex-col" style={{ background: '#0B0E11', minHeight: '100vh' }}>
      {/* Market header */}
      <MarketHeader
        market={selectedMarket}
        markets={markets}
        selectedSymbol={selectedSymbol}
        onSelectSymbol={setSelectedSymbol}
        isProMode={isProMode}
      />

      {/* Top Section: Chart (left) | OrderForm/BinaryForm (right) */}
      <div className="flex" style={{ height: 'calc(100vh - 48px - 48px)' }}>
        {/* Left: K-Line Chart */}
        <div className="flex-1 min-w-0 flex flex-col">
          <TradingChart
            symbol={selectedSymbol}
            timeframe={timeframe}
            onTimeframeChange={setTimeframe}
            isProMode={isProMode}
            proCandles={proCandles}
            markers={markers}
          />
        </div>

        {/* Vertical divider */}
        <div className="w-px shrink-0" style={{ background: '#1E2329' }} />

        {/* Right: Standard Order Form or Pro Binary Form */}
        {isProMode ? (
          <div className="w-[320px] flex flex-col shrink-0 h-full">
            <BinaryOrderForm
              symbol={selectedSymbol}
              balance={balance}
              activeTrades={activeTrades}
              completedTrades={completedTrades}
              toast={toast}
              onPlaceTrade={placeTrade}
              onExitPro={() => toggleProMode()}
              onClearToast={() => setToast(null)}
            />
          </div>
        ) : (
          <div className="w-[320px] flex flex-col shrink-0 overflow-y-auto scrollbar-thin" style={{ background: '#151A20' }}>
            <OrderForm
              symbol={selectedSymbol}
              onTogglePro={() => toggleProMode(selectedMarket?.price, selectedSymbol)}
            />
          </div>
        )}
      </div>

      {/* Bottom Section: pushed below viewport, scroll to see */}
      <div className="flex" style={{ height: '320px', borderTop: '1px solid #1E2329' }}>
        {/* Bottom-Left: Balances/Positions/etc */}
        <div className="flex-1 min-w-0 flex flex-col" style={{ background: '#151A20' }}>
          <BottomPanel positions={[]} symbol={selectedSymbol} />
        </div>

        {/* Vertical divider */}
        <div className="w-px shrink-0" style={{ background: '#1E2329' }} />

        {/* Bottom-Right: Order Book */}
        <div className="w-[320px] flex flex-col shrink-0" style={{ background: '#151A20' }}>
          <OrderBook symbol={selectedSymbol} />
        </div>
      </div>
    </div>
  );
}
