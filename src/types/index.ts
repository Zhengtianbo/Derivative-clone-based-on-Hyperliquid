export interface Market {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume24h: number;
  openInterest: number;
  fundingRate: number;
  markPrice: number;
  oraclePrice: number;
}

export interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
}

export interface OrderBook {
  asks: OrderBookEntry[];
  bids: OrderBookEntry[];
  spread: number;
  spreadPercent: number;
}

export interface RecentTrade {
  price: number;
  size: number;
  time: string;
  side: 'buy' | 'sell';
}

export interface Position {
  coin: string;
  size: number;
  positionValue: number;
  entryPrice: number;
  markPrice: number;
  pnl: number;
  pnlPercent: number;
  liqPrice: number;
  margin: number;
  funding: number;
}

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type TimeFrame = '5m' | '15m' | '1h' | '4h' | 'D' | 'W';
export type OrderType = 'market' | 'limit' | 'pro';
export type OrderSide = 'buy' | 'sell';
export type MarginMode = 'cross' | 'isolated';

export interface WalletState {
  connected: boolean;
  address: string | null;
  balance: number;
}
