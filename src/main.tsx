import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { WalletProvider } from '@/hooks/useWallet';
import { LanguageProvider } from '@/hooks/useLanguage';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <LanguageProvider>
        <WalletProvider>
          <App />
        </WalletProvider>
      </LanguageProvider>
    </HashRouter>
  </StrictMode>,
);
