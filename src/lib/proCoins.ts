// Coins supported in Pro mode
export const PRO_COINS = ['BTC', 'ETH', 'SOL', 'BNB', 'XRP'];

export function isProCoin(symbol: string): boolean {
  return PRO_COINS.includes(symbol.toUpperCase().replace(/-PERP$/, '').replace(/-USDC$/, ''));
}

// Local SVG icon path (never fails, no external loading)
export function getProCoinIcon(symbol: string): string {
  const upper = symbol.toUpperCase().replace(/-PERP$/, '').replace(/-USDC$/, '');
  if (PRO_COINS.includes(upper)) {
    return `/coins/${upper}.svg`;
  }
  return '';
}

// Color for non-Pro coins fallback
export function getCoinColor(symbol: string): string {
  const map: Record<string, string> = {
    BTC: '#F7931A',
    ETH: '#627EEA',
    SOL: '#14F195',
    BNB: '#F0B90B',
    XRP: '#23292F',
  };
  return map[symbol.toUpperCase()] || '#3DDBB3';
}
