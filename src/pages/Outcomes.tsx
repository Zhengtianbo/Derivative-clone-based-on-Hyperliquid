import { useState } from 'react';
import { Search } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';

interface Market {
  id: string;
  question: string;
  volume: string;
  chance: number;
  endDate: string;
}

const MARKETS: Market[] = [
  { id: '1', question: 'Will BTC reach $100k by end of 2025?', volume: '$2.4M', chance: 65, endDate: 'Dec 31, 2025' },
  { id: '2', question: 'Will ETH ETF be approved in 2025?', volume: '$1.8M', chance: 78, endDate: 'Jun 30, 2025' },
  { id: '3', question: 'Will HYPE reach $100 by end of Q2?', volume: '$890K', chance: 42, endDate: 'Jun 30, 2025' },
  { id: '4', question: 'Will SOL flip ETH market cap in 2025?', volume: '$3.1M', chance: 23, endDate: 'Dec 31, 2025' },
  { id: '5', question: 'Will USDC depeg below $0.95 in 2025?', volume: '$560K', chance: 8, endDate: 'Dec 31, 2025' },
  { id: '6', question: 'Will a new CEX hack exceed $500M in 2025?', volume: '$1.2M', chance: 35, endDate: 'Dec 31, 2025' },
];

const TABS = ['Active', 'Resolved', 'All'];

export default function Outcomes() {
  const [activeTab, setActiveTab] = useState('Active');
  const [search, setSearch] = useState('');

  const filtered = MARKETS.filter((m) =>
    m.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout title="Outcomes" subtitle="Predict the future. Trade on outcomes.">
      <>
        {/* Search and filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="text"
              placeholder="Search markets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 pl-9 pr-3 text-sm rounded-md text-white placeholder-[#6B7280] outline-none"
              style={{ background: '#1A1F26', border: '1px solid #1E2329', fontSize: '13px' }}
            />
          </div>
          <div className="flex rounded-md overflow-hidden" style={{ background: '#0B0E11' }}>
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 h-8 text-xs transition-colors duration-150 ${
                  activeTab === tab ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                }`}
                style={{ background: activeTab === tab ? '#232B35' : 'transparent' }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Markets */}
        <div className="space-y-2">
          {filtered.map((market) => (
            <div
              key={market.id}
              className="rounded-lg border p-4 cursor-pointer hover:border-[#3DDBB3] transition-colors duration-150"
              style={{ background: '#151A20', borderColor: '#1E2329' }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-sm text-white font-medium">{market.question}</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-[#6B7280]">Volume: {market.volume}</span>
                    <span className="text-xs text-[#6B7280]">Ends: {market.endDate}</span>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <div className="text-lg font-semibold font-mono-data" style={{ color: market.chance > 50 ? '#3DDBB3' : '#3DDBB3' }}>
                    {market.chance}%
                  </div>
                  <div className="text-[10px] text-[#6B7280]">chance</div>
                </div>
              </div>
              {/* Progress bar */}
              <div className="mt-3 h-2 rounded-full overflow-hidden" style={{ background: '#1C2229' }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${market.chance}%`,
                    background: market.chance > 50 ? '#3DDBB3' : '#3DDBB3',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </>
    </DashboardLayout>
  );
}
