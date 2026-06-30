import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';

interface Validator {
  name: string;
  description: string;
  stake: number;
  yourStake: string;
  uptime: string;
  apr: string;
  status: string;
  commission: string;
}

const VALIDATORS: Validator[] = [
  { name: 'GalaxyDigital', description: 'Galaxy is a digital asset and...', stake: 837112, yourStake: '-', uptime: '62.49%', apr: '1.33%', status: 'Active', commission: '5.00%' },
  { name: 'Enigma - Hypedexer.com X Meria', description: 'Hypedexer.com: Real-time Hyper...', stake: 3244593, yourStake: '-', uptime: '99.69%', apr: '2.17%', status: 'Active', commission: '3.00%' },
  { name: 'Liquid Spirit x Hydromancer x Rekt Gang', description: 'Culture meets infrastructure i...', stake: 4306105, yourStake: '-', uptime: '100.00%', apr: '2.18%', status: 'Active', commission: '3.00%' },
  { name: 'Hyperbeat x P2P x Hypio', description: 'Hyperbeat x P2P.org x Hypio is...', stake: 4452810, yourStake: '-', uptime: '100.00%', apr: '2.20%', status: 'Active', commission: '2.00%' },
  { name: 'B-Harvest', description: 'Provides secure validation ser...', stake: 5193146, yourStake: '-', uptime: '100.00%', apr: '2.13%', status: 'Active', commission: '5.00%' },
  { name: 'Flowdesk', description: 'Flowdesk is a leading global l...', stake: 5470461, yourStake: '-', uptime: '100.00%', apr: '2.25%', status: 'Active', commission: '0.00%' },
  { name: 'Alphaticks', description: 'Alphaticks', stake: 5507994, yourStake: '-', uptime: '100.00%', apr: '2.22%', status: 'Active', commission: '1.00%' },
  { name: 'ValiDAO', description: "The People's Validator. Zero s...", stake: 6586397, yourStake: '-', uptime: '100.00%', apr: '2.16%', status: 'Active', commission: '4.00%' },
  { name: 'USDT0 x Luganodes', description: 'USDT0 has partnered with Lugan...', stake: 6936234, yourStake: '-', uptime: '100.00%', apr: '2.18%', status: 'Active', commission: '3.00%' },
  { name: 'Kinetiq x Hyperion', description: 'Kinetiq x Hyperion is run by P...', stake: 7142128, yourStake: '-', uptime: '100.00%', apr: '2.16%', status: 'Active', commission: '4.00%' },
  { name: 'Purrposeful x HyBridge x PiP', description: 'Securing the network, bridging...', stake: 7207183, yourStake: '-', uptime: '100.00%', apr: '2.21%', status: 'Active', commission: '1.75%' },
  { name: 'Bitwise Onchain Solutions x FalconX', description: 'Trusted infrastructure for ins...', stake: 8001103, yourStake: '-', uptime: '100.00%', apr: '2.18%', status: 'Active', commission: '3.00%' },
  { name: 'HypurrCorea - Spacebar x DeSpread', description: 'Bringing the most experimental...', stake: 8252444, yourStake: '-', uptime: '100.00%', apr: '2.18%', status: 'Active', commission: '3.00%' },
  { name: 'ASXN', description: 'Boutique Digital Assets Resear...', stake: 8870030, yourStake: '-', uptime: '100.00%', apr: '2.14%', status: 'Active', commission: '4.90%' },
  { name: 'CMI', description: 'Your APR Maximizer HyperMaker...', stake: 9301573, yourStake: '-', uptime: '100.00%', apr: '2.25%', status: 'Active', commission: '0.00%' },
];

const TABS = ['Validator Performance', 'Staking Reward History', 'Staking Action History'];

export default function Staking() {
  const [activeTab, setActiveTab] = useState('Validator Performance');

  return (
    <DashboardLayout
      title="Staking"
      subtitle="The Hyperliquid L1 is a proof-of-stake blockchain where stakers delegate the native token HYPE to validators to earn staking rewards. Stakers only receive rewards when the validator successfully participates in consensus, so stakers should only delegate to reputable and trusted validators."
      actions={
        <button
          className="px-4 h-9 text-sm rounded-md font-medium transition-all duration-150"
          style={{ background: '#3DDBB3', color: '#0B0E11' }}
          onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.1)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
        >
          Connect
        </button>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg p-4 border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
          <div className="text-xs text-[#9CA3AF] mb-1">Total Staked</div>
          <div className="text-2xl font-bold text-white font-mono-data">436,221,577</div>
          <div className="text-xs text-[#9CA3AF] mt-2">Your Stake</div>
          <div className="text-xl font-semibold text-white font-mono-data">0</div>
        </div>
        <div className="rounded-lg p-4 border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
          <div className="text-xs text-[#9CA3AF] mb-2">Staking Balance</div>
          {[
            ['Available to Transfer to Staking Balance', '0.00000000 HYPE'],
            ['Available to Stake', '0.00000000 HYPE'],
            ['Total Staked', '0.00000000 HYPE'],
            ['Pending Transfers to Spot Balance', '0.00000000 HYPE'],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between text-xs py-1">
              <span className="text-[#9CA3AF]">{label}</span>
              <span className="text-white font-mono-data">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="rounded-lg border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
        <div className="flex items-center px-4 border-b border-[#1E2329] overflow-x-auto scrollbar-thin">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-4 h-9 text-xs whitespace-nowrap transition-colors duration-150 ${
                activeTab === tab ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full" style={{ background: '#3DDBB3' }} />
              )}
            </button>
          ))}
          <div className="flex-1" />
          <button className="px-3 h-7 text-xs text-[#9CA3AF]">7D &#9662;</button>
        </div>

        {/* Validator table */}
        {activeTab === 'Validator Performance' && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1E2329]">
                  {['Name', 'Description', 'Stake', 'Your Stake', 'Uptime', 'Est. APR', 'Status', 'Commission'].map((h) => (
                    <th key={h} className="text-left px-4 py-2 text-[11px] text-[#6B7280] font-normal whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {VALIDATORS.map((v) => (
                  <tr key={v.name} className="border-b border-[#1A1E24] hover:bg-[#232B35] transition-colors duration-100">
                    <td className="px-4 py-2 text-sm text-white whitespace-nowrap">{v.name}</td>
                    <td className="px-4 py-2 text-xs text-[#9CA3AF] max-w-[200px] truncate">{v.description}</td>
                    <td className="px-4 py-2 text-xs text-white font-mono-data whitespace-nowrap">{v.stake.toLocaleString()}</td>
                    <td className="px-4 py-2 text-xs text-[#9CA3AF] font-mono-data">{v.yourStake}</td>
                    <td className="px-4 py-2 text-xs text-white font-mono-data">{v.uptime}</td>
                    <td className="px-4 py-2 text-xs font-mono-data" style={{ color: '#3DDBB3' }}>{v.apr}</td>
                    <td className="px-4 py-2 text-xs" style={{ color: '#3DDBB3' }}>{v.status}</td>
                    <td className="px-4 py-2 text-xs text-white font-mono-data">{v.commission}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center justify-between px-4 py-2 border-t border-[#1E2329]">
              <button className="text-xs transition-colors duration-150" style={{ color: '#3DDBB3' }}>
                View All
              </button>
              <span className="text-xs text-[#6B7280]">1-25 of 32</span>
            </div>
          </div>
        )}
        {activeTab !== 'Validator Performance' && (
          <div className="flex items-center justify-center h-24">
            <p className="text-sm text-[#9CA3AF]">No data available</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
