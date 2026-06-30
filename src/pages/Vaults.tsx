import { Search } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';

export default function Vaults() {
  return (
    <DashboardLayout
      title="Vaults"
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
      {/* TVL */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-lg p-4 border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
          <div className="text-xs text-[#9CA3AF] mb-1">Total Value Locked</div>
          <div className="text-2xl font-bold text-white font-mono-data">$0</div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
          <input
            type="text"
            placeholder="Search by vault address, name or leader..."
            className="w-full h-9 pl-9 pr-3 text-sm rounded-md text-white placeholder-[#6B7280] outline-none"
            style={{ background: '#1A1F26', border: '1px solid #1E2329', fontSize: '13px' }}
          />
        </div>
        <button className="px-3 h-9 text-xs rounded-md border text-[#9CA3AF]" style={{ background: '#1C2229', borderColor: '#1E2329' }}>
          Leading, Deposited, Others &#9662;
        </button>
        <button className="px-3 h-9 text-xs rounded-md border text-[#9CA3AF]" style={{ background: '#1C2229', borderColor: '#1E2329' }}>
          30D &#9662;
        </button>
      </div>

      {/* Protocol Vaults */}
      <div className="rounded-lg border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E2329]">
          <h3 className="text-sm font-medium text-white">Protocol Vaults</h3>
          <span className="text-xs text-[#6B7280]">Snapshot</span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1E2329]">
              {['Vault', 'Leader', 'APR', 'TVL', 'Your Deposit', 'Age (days)', 'Snapshot'].map((h) => (
                <th key={h} className="text-left px-4 py-2 text-[11px] text-[#6B7280] font-normal whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={7} className="px-4 py-8 text-center text-sm text-[#9CA3AF]">No data available</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* User Vaults */}
      <div className="rounded-lg border" style={{ background: '#151A20', borderColor: '#1E2329' }}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E2329]">
          <h3 className="text-sm font-medium text-white">User Vaults</h3>
          <span className="text-xs text-[#6B7280]">Snapshot</span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1E2329]">
              {['Vault', 'APR', 'Leader', 'APR', 'TVL', 'Your Deposit', 'Age (days)', 'Snapshot'].map((h) => (
                <th key={h} className="text-left px-4 py-2 text-[11px] text-[#6B7280] font-normal whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={8} className="px-4 py-8 text-center text-sm text-[#9CA3AF]">No data available</td>
            </tr>
          </tbody>
        </table>
        <div className="flex items-center justify-end px-4 py-2 border-t border-[#1E2329] gap-3">
          <span className="text-xs text-[#6B7280]">Rows per page: 10 &#9662;</span>
          <span className="text-xs text-[#6B7280]">1-0 of 0</span>
          <div className="flex gap-1">
            <button className="p-1 text-[#6B7280]">&lt;</button>
            <button className="p-1 text-[#6B7280]">&gt;</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
