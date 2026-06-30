import { useState } from 'react';
import { Search } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';

interface Trader {
  rank: number;
  address: string;
  accountValue: string;
  pnl: string;
  roi: string;
  volume: string;
}

const TRADERS: Trader[] = [
  { rank: 1, address: '0x393d...2109', accountValue: '$1,053,318,872.58', pnl: '$412,320,861.11', roi: '49.97%', volume: '$0.00' },
  { rank: 2, address: '0x488d...fe08', accountValue: '$219,545,567.89', pnl: '$80,773,116.64', roi: '58.21%', volume: '$0.00' },
  { rank: 3, address: '0x4eb8...7819', accountValue: '$175,028,884.57', pnl: '$61,476,861.85', roi: '54.14%', volume: '$0.00' },
  { rank: 4, address: '0x05ca...c655', accountValue: '$169,635,998.71', pnl: '$59,537,921.69', roi: '54.08%', volume: '$0.00' },
  { rank: 5, address: '0x90b3...b98a', accountValue: '$136,578,698.31', pnl: '$50,633,566.59', roi: '58.91%', volume: '$0.00' },
  { rank: 6, address: '0x8553...737f', accountValue: '$136,331,816.92', pnl: '$50,065,194.06', roi: '58.04%', volume: '$0.00' },
  { rank: 7, address: '0xe44b...9ea8', accountValue: '$51,025,134.82', pnl: '$38,211,908.90', roi: '38.87%', volume: '$0.00' },
  { rank: 8, address: '0x4e14...0eab', accountValue: '$72,696,347.26', pnl: '$37,418,767.28', roi: '54.82%', volume: '$800,000.00' },
  { rank: 9, address: '0x493d...63e3', accountValue: '$95,673,572.65', pnl: '$35,621,935.21', roi: '58.61%', volume: '$0.00' },
  { rank: 10, address: '0x082e...ca88', accountValue: '$29,489,015.97', pnl: '$35,392,888.81', roi: '239.20%', volume: '$0.00' },
];

export default function Leaderboard() {
  const [search, setSearch] = useState('');

  return (
    <DashboardLayout title="Leaderboard">
      <>
        <p className="text-xs text-[#9CA3AF]">
          Excludes accounts with less than 100k USDC account value and less than 10M USDC trading volume. ROI = PNL / max(100, starting account value + maximum net deposits) for the time window.
        </p>

        {/* Search and filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="text"
              placeholder="Search by wallet address..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 pl-9 pr-3 text-sm rounded-md text-white placeholder-[#6B7280] outline-none"
              style={{ background: '#1A1F26', border: '1px solid #1E2329', fontSize: '13px' }}
            />
          </div>
          <button className="px-3 h-9 text-xs rounded-md border text-[#9CA3AF]" style={{ background: '#1C2229', borderColor: '#1E2329' }}>
            30D &#9662;
          </button>
        </div>

        {/* Table */}
        <div className="rounded-lg border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1E2329]">
                  {['Rank', 'Trader', 'Account Value', 'PNL (30D)', 'ROI (30D)', 'Volume (30D)'].map((h) => (
                    <th key={h} className="text-left px-4 py-2 text-[11px] text-[#6B7280] font-normal whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TRADERS.map((t) => (
                  <tr key={t.rank} className="border-b border-[#1A1E24] hover:bg-[#232B35] transition-colors duration-100">
                    <td className="px-4 py-2 text-xs text-white font-mono-data">{t.rank}</td>
                    <td className="px-4 py-2 text-xs text-white font-mono-data">{t.address}</td>
                    <td className="px-4 py-2 text-xs text-white font-mono-data">{t.accountValue}</td>
                    <td className="px-4 py-2 text-xs font-mono-data" style={{ color: '#3DDBB3' }}>{t.pnl}</td>
                    <td className="px-4 py-2 text-xs font-mono-data" style={{ color: '#3DDBB3' }}>{t.roi}</td>
                    <td className="px-4 py-2 text-xs text-white font-mono-data">{t.volume}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-end px-4 py-2 border-t border-[#1E2329] gap-3">
            <span className="text-xs text-[#6B7280]">Rows per page: 10 &#9662;</span>
            <span className="text-xs text-[#6B7280]">1-10 of 39360</span>
            <div className="flex gap-1">
              <button className="p-1 text-[#6B7280]">&lt;</button>
              <button className="p-1 text-[#6B7280]">&gt;</button>
            </div>
          </div>
        </div>
      </>
    </DashboardLayout>
  );
}
