import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WalletModal from './WalletModal';
import LanguageModal from './LanguageModal';
import { useWallet } from '@/hooks/useWallet';
import { useState } from 'react';

export default function Layout() {
  const { wallet, showModal, setShowModal, connect, disconnect } = useWallet();
  const [showLang, setShowLang] = useState(false);

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background: '#0B0E11' }}>
      <Header
        onConnect={() => setShowModal(true)}
        walletConnected={wallet.connected}
        walletAddress={wallet.address}
        onDisconnect={disconnect}
        onLanguage={() => setShowLang(true)}
      />

      <main className="flex-1 relative z-10 overflow-auto scrollbar-thin">
        <Outlet />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      {showModal && (
        <WalletModal onClose={() => setShowModal(false)} onConnect={connect} />
      )}
      {showLang && (
        <LanguageModal onClose={() => setShowLang(false)} />
      )}
    </div>
  );
}


