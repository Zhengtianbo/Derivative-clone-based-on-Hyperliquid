import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import TradeLayout from '@/components/TradeLayout';
import Trade from '@/pages/Trade';
import Portfolio from '@/pages/Portfolio';
import Earn from '@/pages/Earn';
import Vaults from '@/pages/Vaults';
import Staking from '@/pages/Staking';
import Referrals from '@/pages/Referrals';
import Leaderboard from '@/pages/Leaderboard';
import Outcomes from '@/pages/Outcomes';
import Faucet from '@/pages/Faucet';

export default function App() {
  return (
    <Routes>
      <Route element={<TradeLayout />}>
        <Route path="/trade" element={<Trade />} />
      </Route>
      <Route element={<Layout />}>
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/earn" element={<Earn />} />
        <Route path="/vaults" element={<Vaults />} />
        <Route path="/staking" element={<Staking />} />
        <Route path="/referrals" element={<Referrals />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/outcomes" element={<Outcomes />} />
        <Route path="/faucet" element={<Faucet />} />
      </Route>
      <Route path="*" element={<Navigate to="/trade" replace />} />
    </Routes>
  );
}
