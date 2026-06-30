import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Settings, Globe, ChevronDown, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

interface HeaderProps {
  onConnect: () => void;
  walletConnected: boolean;
  walletAddress: string | null;
  onDisconnect: () => void;
  onLanguage: () => void;
}

const MORE_ITEMS = [
  { label: 'Testnet', href: 'https://app.hyperliquid-testnet.xyz/trade' },
  { label: 'Explorer', href: 'https://app.hyperliquid.xyz/explorer' },
  { label: 'Sub-Accounts', href: 'https://app.hyperliquid.xyz/subAccounts' },
  { label: 'API', href: 'https://app.hyperliquid.xyz/API' },
  { label: 'Builder Codes', href: 'https://app.hyperliquid.xyz/builderCodes' },
  { label: 'Multi-Sig', href: 'https://app.hyperliquid.xyz/multiSig' },
  { label: 'Points', href: 'https://app.hyperliquid.xyz/points' },
  { label: 'Funding Comparison', href: 'https://app.hyperliquid.xyz/fundingComparison' },
  { label: 'Announcements', href: 'https://app.hyperliquid.xyz/announcements' },
  { label: 'Stats', href: 'https://hyperscreener.asxn.xyz/home' },
  { label: 'Docs', href: 'https://hyperliquid.gitbook.io/hyperliquid-docs' },
];

export default function Header({ onConnect, walletConnected, walletAddress, onDisconnect, onLanguage }: HeaderProps) {
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const { t } = useLanguage();

  const navItems = [
    { label: t('trade'), path: '/trade' },
    { label: t('outcomes'), path: '/outcomes' },
    { label: t('portfolio'), path: '/portfolio' },
    { label: t('earn'), path: '/earn' },
    { label: t('vaults'), path: '/vaults' },
    { label: t('staking'), path: '/staking' },
    { label: t('referrals'), path: '/referrals' },
    { label: t('leaderboard'), path: '/leaderboard' },
    { label: t('faucet'), path: '/faucet' },
  ];

  return (
    <header className="h-[48px] border-b flex items-center px-4 shrink-0 relative z-50" style={{ background: '#151A20', borderColor: '#1E2329' }}>
      {/* Logo */}
      <Link to="/trade" className="flex items-center gap-2 mr-8">
        <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
          <path d="M10 0L20 10L10 20L0 10L10 0Z" fill="#3DDBB3" />
          <path d="M10 4L16 10L10 16L4 10L10 4Z" fill="#0B0E11" />
        </svg>
        <span className="text-[15px] font-medium text-white">Hyperliquid</span>
        <span className="text-[10px]" style={{ color: '#3DDBB3' }}>&beta;</span>
      </Link>

      {/* Nav - increased spacing */}
      <nav className="flex items-center gap-1 flex-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className="relative px-4 py-1.5 text-[14px] rounded-md transition-colors duration-100"
              style={{ color: isActive ? '#FFFFFF' : '#9CA3AF' }}
            >
              {item.label}
              {isActive && <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full" style={{ background: '#3DDBB3' }} />}
            </Link>
          );
        })}

        {/* More dropdown */}
        <div className="relative">
          <button
            onClick={() => setMoreOpen(!moreOpen)}
            className="flex items-center gap-1 px-4 py-1.5 text-[14px] transition-colors duration-100"
            style={{ color: '#9CA3AF' }}
          >
            {t('more')}
            <ChevronDown size={14} className="transition-transform duration-200" style={{ transform: moreOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
          </button>
          {moreOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setMoreOpen(false)} />
              <div
                className="absolute top-full left-0 mt-1 py-2 rounded-lg border min-w-[200px] z-50"
                style={{ background: '#1C2229', borderColor: '#1E2329', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
              >
                {MORE_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-2 text-[13px] transition-colors duration-75"
                    style={{ color: '#9CA3AF' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; e.currentTarget.style.background = '#232B35'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#9CA3AF'; e.currentTarget.style.background = 'transparent'; }}
                  >
                    {item.label}
                    <ExternalLink size={12} style={{ color: '#6B7280' }} />
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </nav>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button className="p-2 transition-colors duration-100" style={{ color: '#9CA3AF' }}>
          <Settings size={18} />
        </button>
        <button onClick={onLanguage} className="p-2 transition-colors duration-100" style={{ color: '#9CA3AF' }}>
          <Globe size={18} />
        </button>
        {walletConnected && walletAddress ? (
          <button
            onClick={onDisconnect}
            className="px-5 py-1.5 text-[14px] rounded-md border transition-all duration-100"
            style={{ background: '#1C2229', borderColor: '#1E2329', color: '#FFFFFF' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#3DDBB3'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#1E2329'; }}
          >
            {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
          </button>
        ) : (
          <button
            onClick={onConnect}
            className="px-6 py-1.5 text-[14px] font-medium rounded-md border transition-all duration-100"
            style={{ background: '#3DDBB3', borderColor: '#3DDBB3', color: '#0B0E11' }}
            onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.08)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
          >
            {t('connect')}
          </button>
        )}
      </div>
    </header>
  );
}
