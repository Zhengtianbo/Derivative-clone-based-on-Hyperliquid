import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WalletModal from './WalletModal';
import LanguageModal from './LanguageModal';
import { useWallet } from '@/hooks/useWallet';
import { useState } from 'react';

export default function TradeLayout() {
  const { wallet, showModal, setShowModal, connect, disconnect } = useWallet();
  const [showLang, setShowLang] = useState(false);

  return (
    <div className="flex flex-col" style={{ background: '#0B0E11', minHeight: '100vh' }}>
      <Header onConnect={() => setShowModal(true)} walletConnected={wallet.connected} walletAddress={wallet.address} onDisconnect={disconnect} onLanguage={() => setShowLang(true)} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {showModal && <WalletModal onClose={() => setShowModal(false)} onConnect={connect} />}
      {showLang && <LanguageModal onClose={() => setShowLang(false)} />}
    </div>
  );
}
