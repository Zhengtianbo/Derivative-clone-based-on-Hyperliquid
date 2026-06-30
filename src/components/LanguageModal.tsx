import { X, Check } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

interface LanguageModalProps {
  onClose: () => void;
}

export default function LanguageModal({ onClose }: LanguageModalProps) {
  const { lang, setLang, labels } = useLanguage();

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', zIndex: 100 }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[360px] rounded-xl p-5"
        style={{ background: '#151A20', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-3 right-3 transition-colors duration-75" style={{ color: '#9CA3AF' }}>
          <X size={18} />
        </button>
        <h2 className="text-base font-semibold text-white mb-4">Language</h2>
        <div className="space-y-1">
          {(Object.entries(labels) as [string, string][]).map(([code, label]) => {
            const isActive = lang === code;
            return (
              <button
                key={code}
                onClick={() => { setLang(code as typeof lang); onClose(); }}
                className="w-full flex items-center justify-between text-left px-3 py-2 rounded-md text-sm transition-colors duration-75"
                style={{
                  color: isActive ? '#3DDBB3' : '#9CA3AF',
                  background: isActive ? '#232B35' : 'transparent',
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = '#232B35'; }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
              >
                {label}
                {isActive && <Check size={14} style={{ color: '#3DDBB3' }} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
