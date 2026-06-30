// CoinGecko coin image IDs for popular tokens
const COIN_IMAGE_IDS: Record<string, string> = {
  BTC: '1/small/bitcoin.png',
  ETH: '279/small/ethereum.png',
  SOL: '4128/small/solana.png',
  HYPE: '33829/small/hyperliquid.png',
  AVAX: '12559/small/avalanche-2.png',
  SUI: '26375/small/sui.png',
  APT: '26455/small/aptos.png',
  ARB: '16547/small/arbitrum.png',
  OP: '25244/small/optimism.png',
  LINK: '877/small/chainlink.png',
  AAVE: '12645/small/aave.png',
  UNI: '12504/small/uniswap.png',
  DOGE: '5/small/dogecoin.png',
  XRP: '44/small/xrp.png',
  BNB: '825/small/bnb-chain.png',
  ADA: '975/small/cardano.png',
  TRX: '1094/small/tron.png',
  TON: '17980/small/toncoin.png',
  DOT: '12171/small/polkadot.png',
  NEAR: '10365/small/near.png',
  ATOM: '1481/small/cosmos.png',
  LTC: '2/small/litecoin.png',
  BCH: '1831/small/bitcoin-cash.png',
  ETC: '453/small/ethereum-classic.png',
  FIL: '12817/small/filecoin.png',
  ICP: '14495/small/internet-computer.png',
  KAS: '22732/small/kaspa.png',
  XLM: '100/small/stellar.png',
  VET: '1167/small/vechain.png',
  ALGO: '4380/small/algorand.png',
  FTM: '4001/small/fantom.png',
  MATIC: '4713/small/polygon.png',
  CRV: '15504/small/curve-dao-token.png',
  GMX: '18323/small/gmx.png',
  SNX: '3406/small/synthetix-network-token.png',
  PYTH: '31924/small/pyth.png',
  JUP: '34030/small/jupiter.png',
  WIF: '33566/small/dogwifcoin.png',
  BONK: '28600/small/bonk.png',
  WLD: '27713/small/worldcoin-wld.png',
  RENDER: '11636/small/render-token.png',
  FET: '5681/small/fetch-ai.png',
  TAO: '28206/small/bittensor.png',
  SEI: '28285/small/sei.png',
  STRK: '26433/small/starknet.png',
  ZRO: '29894/small/layerzero.png',
  AR: '12745/small/arweave.png',
  PEPE: '29850/small/pepe.png',
  SHIB: '11939/small/shiba-inu.png',
  FLOKI: '16746/small/floke.png',
  EIGEN: '39758/small/eigenlayer.png',
  ZK: '31256/small/zksync.png',
  MNT: '30977/small/mantle.png',
  POL: '12838/small/polygon.png',
  MORPHO: '32044/small/morpho.png',
  MKR: '1364/small/mkr.png',
  LDO: '13573/small/lido-dao.png',
  PENDLE: '25358/small/pendle.png',
  USDC: '6319/small/usdc.png',
  USDT: '325/small/tether.png',
  DAI: '9956/small/dai.png',
};

const COINGECKO_BASE = 'https://assets.coingecko.com/coins/images/';

export function getCoinLogoUrl(symbol: string): string {
  const upper = symbol.toUpperCase().replace(/-PERP$/, '').replace(/\/.*/, '');
  const path = COIN_IMAGE_IDS[upper];
  if (path) {
    return `${COINGECKO_BASE}${path}`;
  }
  return '';
}

export function getCoinInitial(symbol: string): string {
  return symbol.charAt(0).toUpperCase();
}
