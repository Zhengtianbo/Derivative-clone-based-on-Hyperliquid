import { useState, useEffect, useRef } from 'react';
import { createChart, AreaSeries, type IChartApi, type ISeriesApi } from 'lightweight-charts';
import { Filter } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';

const TABS = [
  'Balances',
  'Positions',
  'Open Orders',
  'TWAP',
  'Trade History',
  'Funding History',
  'Order History',
  'Interest',
  'Deposits and Withdrawals',
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('Positions');
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Area'> | null>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;
    const chart = createChart(chartContainerRef.current, {
      layout: { background: { color: 'transparent' }, textColor: '#6B7280', fontSize: 11, fontFamily: '"JetBrains Mono", monospace' },
      grid: { vertLines: { visible: false }, horzLines: { color: '#1A1E24', style: 2 } },
      crosshair: { mode: 0, vertLine: { color: '#6B7280', width: 1, style: 2, labelBackgroundColor: '#1C2229' }, horzLine: { visible: false } },
      rightPriceScale: { borderColor: '#1E2329' },
      timeScale: { borderColor: '#1E2329', timeVisible: false },
      handleScroll: false,
      handleScale: false,
    });
    const areaSeries = chart.addSeries(AreaSeries, {
      lineColor: '#3DDBB3', lineWidth: 2, topColor: 'rgba(61, 219, 179, 0.15)', bottomColor: 'rgba(61, 219, 179, 0)',
    });
    const now = Math.floor(Date.now() / 1000);
    const data: Array<{ time: never; value: number }> = [];
    for (let i = 30; i >= 0; i--) data.push({ time: (now - i * 24 * 3600) as never, value: 0 });
    areaSeries.setData(data);
    chartRef.current = chart;
    seriesRef.current = areaSeries;
    const handleResize = () => { if (chartContainerRef.current) chart.applyOptions({ width: chartContainerRef.current.clientWidth, height: chartContainerRef.current.clientHeight }); };
    window.addEventListener('resize', handleResize);
    return () => { window.removeEventListener('resize', handleResize); chart.remove(); chartRef.current = null; seriesRef.current = null; };
  }, []);

  return (
    <DashboardLayout
      title="Portfolio"
      actions={
        <>
          {['Link Staking', 'Swap Stablecoins', 'Perps / Spot', 'EVM / Core', 'Account Type', 'Send', 'Withdraw'].map((btn) => (
            <button key={btn} className="px-3 h-8 text-xs rounded-md border transition-colors duration-150" style={{ background: '#151A20', borderColor: '#1E2329', color: '#9CA3AF' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#3DDBB3'; e.currentTarget.style.color = '#FFFFFF'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#1E2329'; e.currentTarget.style.color = '#9CA3AF'; }}>
              {btn}
            </button>
          ))}
          <button className="px-3 h-8 text-xs rounded-md font-medium transition-all duration-150" style={{ background: '#3DDBB3', color: '#0B0E11' }}
            onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}>
            Deposit
          </button>
        </>
      }
    >
      <>
        {/* Stats cards */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-lg p-5 border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
            <div className="text-xs text-[#9CA3AF] mb-2">14 Day Volume</div>
            <div className="text-2xl font-bold text-white font-mono-data">$0</div>
            <button className="text-xs mt-2 transition-colors duration-150" style={{ color: '#3DDBB3' }}>View Volume</button>
          </div>
          <div className="rounded-lg p-5 border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-[#9CA3AF]">Fees (Taker / Maker)</span>
              <button className="text-[10px] text-[#9CA3AF]">Perps &#9662;</button>
            </div>
            <div className="text-xl font-semibold text-white font-mono-data">0.0450% / 0.0150%</div>
            <button className="text-xs mt-2 transition-colors duration-150" style={{ color: '#3DDBB3' }}>View Fee Schedule</button>
          </div>
          <div className="rounded-lg p-5 border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
            <div className="flex items-center justify-between mb-3">
              <button className="text-xs text-[#9CA3AF]">Perps + Spot + Vaults &#9662;</button>
              <button className="text-xs text-[#9CA3AF]">30D &#9662;</button>
            </div>
            <div className="space-y-1.5">
              {[
                ['PNL', '$0.00'], ['Volume', '$0.00'], ['Max Drawdown', '0.00%'], ['Total Equity', '$0.00'],
                ['Perps Account Equity', '$0.00'], ['Spot Account Equity', '$0.00'], ['Earn Balance', '$0.00'],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between text-xs">
                  <span className="text-[#9CA3AF]">{label}</span>
                  <span className="text-white font-mono-data">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PnL Chart */}
        <div className="rounded-lg border p-4" style={{ background: '#151A20', borderColor: '#1E2329' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex gap-4">
              {['Account Value', 'PnL', 'Perps PnL'].map((tab) => (
                <button key={tab} className="text-xs text-[#9CA3AF] hover:text-white transition-colors duration-150">{tab}</button>
              ))}
            </div>
            <button className="text-xs text-[#9CA3AF]">30D &#9662;</button>
          </div>
          <div ref={chartContainerRef} className="w-full h-[200px]" />
        </div>

        {/* Bottom panel */}
        <div className="rounded-lg border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
          <div className="flex items-center px-3 border-b border-[#1E2329] overflow-x-auto scrollbar-thin">
            {TABS.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`relative px-4 h-9 text-xs whitespace-nowrap transition-colors duration-150 ${activeTab === tab ? 'text-white' : 'text-[#9CA3AF] hover:text-white'}`}>
                {tab}
                {activeTab === tab && <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full" style={{ background: '#3DDBB3' }} />}
              </button>
            ))}
            <div className="flex-1" />
            <button className="flex items-center gap-1 px-3 h-7 text-xs text-[#9CA3AF] hover:text-white transition-colors duration-150">
              <Filter size={12} /> Filter
            </button>
          </div>
          <div className="p-4">
            {activeTab === 'Positions' ? (
              <>
                <div className="grid grid-cols-9 px-3 py-1.5">
                  {['Coin', 'Size', 'Position Value', 'Entry Price', 'Mark Price', 'PnL (ROE %)', 'Liq. Price', 'Margin', 'Funding'].map((h) => (
                    <span key={h} className="text-[11px] text-[#6B7280] font-mono-data">{h}</span>
                  ))}
                </div>
                <div className="flex items-center justify-center h-24">
                  <div className="px-8 py-6 rounded-lg border border-dashed" style={{ borderColor: '#1E2329' }}>
                    <p className="text-sm text-[#9CA3AF]">No open positions yet</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-24">
                <div className="px-8 py-6 rounded-lg border border-dashed" style={{ borderColor: '#1E2329' }}>
                  <p className="text-sm text-[#9CA3AF]">No data available</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    </DashboardLayout>
  );
}
