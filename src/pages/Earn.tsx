import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useWallet } from '@/hooks/useWallet';

interface Asset {
  name: string;
  ltv: string;
  apy: number;
  oraclePrice: string;
  supplied: string;
  interestEarned: string;
  totalSupplied: string;
}

const ASSETS: Asset[] = [
  { name: 'USDC', ltv: 'N/A', apy: 1.71, oraclePrice: '$1.00', supplied: '0.00000000 USDC', interestEarned: '0.00000000 USDC', totalSupplied: '116,384,604.89 USDC' },
  { name: 'USDH', ltv: 'N/A', apy: 2.73, oraclePrice: '$1.00', supplied: '0.00000000 USDH', interestEarned: '0.00000000 USDH', totalSupplied: '2,004,639.13 USDH' },
  { name: 'USDT', ltv: 'N/A', apy: 2.82, oraclePrice: '$1.00', supplied: '0.00000000 USDT', interestEarned: '0.00000000 USDT', totalSupplied: '2,539,904.26 USDT' },
];

export default function Earn() {
  const { setShowModal } = useWallet();
  const [tab, setTab] = useState<'supply' | 'borrow'>('supply');

  return (
    <DashboardLayout
      title="Earn"
      subtitle=""
      actions={
        <button
          onClick={() => setShowModal(true)}
          className="px-4 h-9 text-sm rounded-md font-medium transition-all duration-150"
          style={{ background: '#3DDBB3', color: '#0B0E11' }}
          onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.1)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
        >
          Supply
        </button>
      }
    >
      {/* Stats cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-lg p-4 border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
          <div className="text-xs text-[#9CA3AF] mb-1">Your Health Factor</div>
          <div className="text-2xl font-bold text-white font-mono-data">--</div>
        </div>
        <div className="rounded-lg p-4 border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
          <div className="text-xs text-[#9CA3AF] mb-1">Your Total Supplied</div>
          <div className="text-2xl font-bold text-white font-mono-data">$0.00</div>
        </div>
        <div className="rounded-lg p-4 border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
          <div className="text-xs text-[#9CA3AF] mb-1">Your Total Borrowed</div>
          <div className="text-2xl font-bold text-white font-mono-data">$0.00</div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
        <div className="flex px-4 pt-3 pb-1 gap-4 border-b border-[#1E2329]">
          {(['supply', 'borrow'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`relative pb-2 text-sm capitalize transition-colors duration-150 ${
                tab === t ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              {t}
              {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ background: '#3DDBB3' }} />}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1E2329]">
                {['Asset', 'LTV', 'APY', 'Oracle Price', 'Your Supplied', 'Your Interest Earned', 'Total Supplied', 'Action'].map((h) => (
                  <th key={h} className="text-left px-4 py-2 text-[11px] text-[#6B7280] font-normal font-mono-data whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ASSETS.map((asset) => (
                <tr key={asset.name} className="border-b border-[#1A1E24] hover:bg-[#232B35] transition-colors duration-100">
                  <td className="px-4 py-3 text-sm text-white font-medium">{asset.name}</td>
                  <td className="px-4 py-3 text-xs text-[#9CA3AF] font-mono-data underline">{asset.ltv}</td>
                  <td className="px-4 py-3 text-xs font-mono-data" style={{ color: '#3DDBB3' }}>{asset.apy.toFixed(2)}%</td>
                  <td className="px-4 py-3 text-xs text-white font-mono-data">{asset.oraclePrice}</td>
                  <td className="px-4 py-3 text-xs text-[#9CA3AF] font-mono-data">{asset.supplied}</td>
                  <td className="px-4 py-3 text-xs text-[#9CA3AF] font-mono-data">{asset.interestEarned}</td>
                  <td className="px-4 py-3 text-xs text-white font-mono-data">{asset.totalSupplied}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="text-xs transition-colors duration-150" style={{ color: '#3DDBB3' }}>Supply</button>
                      <button className="text-xs text-[#9CA3AF] hover:text-white transition-colors duration-150">Withdraw</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
