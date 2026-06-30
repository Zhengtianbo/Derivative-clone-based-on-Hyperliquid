import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { ExternalLink } from 'lucide-react';

const TABS = ['Referrals', 'Legacy Reward History'];

export default function Referrals() {
  const [activeTab, setActiveTab] = useState('Referrals');

  return (
    <DashboardLayout
      title="Referrals"
      subtitle={
        <span>
          Refer users to earn rewards.{" "}
          <a href="https://hyperliquid.gitbook.io/hyperliquid-docs/referrals" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors duration-150" style={{ color: '#3DDBB3' }}>
            Learn more <ExternalLink size={12} />
          </a>
        </span>
      }
      actions={
        <>
          <button className="px-3 h-9 text-xs rounded-md border text-[#9CA3AF]" style={{ background: '#1C2229', borderColor: '#1E2329' }}>
            Enter Code
          </button>
          <button className="px-3 h-9 text-xs rounded-md border text-[#9CA3AF]" style={{ background: '#1C2229', borderColor: '#1E2329' }}>
            Create Code
          </button>
          <button
            className="px-4 h-9 text-sm rounded-md font-medium transition-all duration-150"
            style={{ background: '#3DDBB3', color: '#0B0E11' }}
            onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
          >
            Claim Rewards
          </button>
        </>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {['Traders Referred', 'Rewards Earned', 'Claimable Rewards'].map((label) => (
          <div key={label} className="rounded-lg p-4 border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
            <div className="text-xs text-[#9CA3AF] mb-1">{label}</div>
            <div className="text-lg font-semibold text-white font-mono-data">--</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="rounded-lg border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
        <div className="flex px-4 border-b border-[#1E2329]">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-4 h-9 text-xs transition-colors duration-150 ${
                activeTab === tab ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full" style={{ background: '#3DDBB3' }} />
              )}
            </button>
          ))}
        </div>
        <div className="p-8 text-center">
          <p className="text-sm text-[#9CA3AF]">Connect wallet to view referral data</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
