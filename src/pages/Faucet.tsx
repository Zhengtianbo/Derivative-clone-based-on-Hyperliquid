import { useLanguage } from '@/hooks/useLanguage';

export default function Faucet() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center h-full" style={{ background: '#0B0E11' }}>
      <h1 className="text-2xl font-semibold text-white mb-4">{t('faucet')}</h1>
      <p className="text-sm" style={{ color: '#9CA3AF' }}>Testnet faucet for funding your account.</p>
    </div>
  );
}
