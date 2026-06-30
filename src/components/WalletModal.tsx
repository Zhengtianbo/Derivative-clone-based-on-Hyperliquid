import { X, Mail, Wallet } from 'lucide-react';

interface WalletModalProps {
  onClose: () => void;
  onConnect: (type: string) => void;
}

const WALLET_OPTIONS = [
  { id: 'default', label: 'Default Wallet', icon: Wallet },
  { id: 'walletconnect', label: 'WalletConnect', icon: null },
  { id: 'okx', label: 'OKX Wallet', icon: null },
  { id: 'coinbase', label: 'Coinbase Wallet', icon: null },
];

export default function WalletModal({ onClose, onConnect }: WalletModalProps) {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(4px)',
        zIndex: 100,
      }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[420px] rounded-xl p-6"
        style={{
          background: '#151A20',
          boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#9CA3AF] hover:text-white transition-colors duration-150"
        >
          <X size={20} />
        </button>

        {/* Title */}
        <h2 className="text-lg font-semibold text-white text-center mb-6">Connect</h2>

        {/* Email option */}
        <button
          onClick={() => onConnect('email')}
          className="w-full flex items-center gap-3 px-4 h-11 rounded-md text-sm text-white transition-all duration-150 mb-4"
          style={{ background: '#1C2229' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#232B35';
            e.currentTarget.style.border = '1px solid #3DDBB3';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#1C2229';
            e.currentTarget.style.border = '1px solid transparent';
          }}
        >
          <Mail size={18} className="text-[#9CA3AF]" />
          Log in with Email
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px" style={{ background: '#1E2329' }} />
          <span className="text-xs text-[#6B7280]">OR</span>
          <div className="flex-1 h-px" style={{ background: '#1E2329' }} />
        </div>

        {/* Wallet options */}
        <div className="space-y-2">
          {WALLET_OPTIONS.map((wallet) => (
            <button
              key={wallet.id}
              onClick={() => onConnect(wallet.id)}
              className="w-full flex items-center gap-3 px-4 h-11 rounded-md text-sm text-white transition-all duration-150"
              style={{ background: '#1C2229' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#232B35';
                e.currentTarget.style.border = '1px solid #3DDBB3';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#1C2229';
                e.currentTarget.style.border = '1px solid transparent';
              }}
            >
              {wallet.id === 'walletconnect' && (
                <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                  <path d="M6 12L16 6L26 12" stroke="#3B99FC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M11 20L16 16L21 20" stroke="#3B99FC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
              {wallet.id === 'okx' && (
                <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="8" fill="#000"/>
                  <path d="M8 8H14V14H8V8ZM18 8H24V14H18V8ZM8 18H14V24H8V18ZM18 18H24V24H18V18Z" fill="#FFF"/>
                </svg>
              )}
              {wallet.id === 'coinbase' && (
                <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="16" fill="#0052FF"/>
                  <path d="M16 24C20.4183 24 24 20.4183 24 16C24 11.5817 20.4183 8 16 8C11.5817 8 8 11.5817 8 16C8 20.4183 11.5817 24 16 24Z" fill="#0052FF" stroke="white" strokeWidth="2"/>
                </svg>
              )}
              {wallet.icon && <wallet.icon size={18} className="text-[#9CA3AF]" />}
              {wallet.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
