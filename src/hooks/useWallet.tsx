import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface WalletState {
  connected: boolean;
  address: string | null;
  balance: number;
}

interface WalletContextType {
  wallet: WalletState;
  showModal: boolean;
  setShowModal: (v: boolean) => void;
  connect: (type: string) => void;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>({ connected: false, address: null, balance: 0 });
  const [showModal, setShowModal] = useState(false);

  const connect = useCallback((type: string) => {
    const mockAddress = '0x' + Array.from({ length: 40 }, () =>
      '0123456789abcdef'[Math.floor(Math.random() * 16)]
    ).join('');
    setWallet({ connected: true, address: mockAddress, balance: 0 });
    setShowModal(false);
    console.log(`Connected via ${type}`);
  }, []);

  const disconnect = useCallback(() => {
    setWallet({ connected: false, address: null, balance: 0 });
  }, []);

  return (
    <WalletContext.Provider value={{ wallet, showModal, setShowModal, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet(): WalletContextType {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
}
