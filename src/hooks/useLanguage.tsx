import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

type Lang = 'en' | 'zh' | 'ja' | 'ko' | 'es' | 'fr' | 'de' | 'ru' | 'tr' | 'vi';

const LANG_LABELS: Record<Lang, string> = {
  en: 'English',
  zh: 'Chinese',
  ja: 'Japanese',
  ko: 'Korean',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  ru: 'Russian',
  tr: 'Turkish',
  vi: 'Vietnamese',
};

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  labels: typeof LANG_LABELS;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: {
    trade: 'Trade', portfolio: 'Portfolio', earn: 'Earn', vaults: 'Vaults',
    staking: 'Staking', referrals: 'Referrals', leaderboard: 'Leaderboard',
    outcomes: 'Outcomes', faucet: 'Faucet',
    more: 'More', connect: 'Connect', search: 'Search',
    orderBook: 'Order Book', trades: 'Trades', market: 'Market',
    limit: 'Limit', pro: 'Pro', buyLong: 'Buy / Long', sellShort: 'Sell / Short',
    available: 'Available', position: 'Position', size: 'Size',
    reduceOnly: 'Reduce Only', tpSl: 'Take Profit / Stop Loss',
    liquidation: 'Liquidation Price', orderValue: 'Order Value',
    marginReq: 'Margin Required', slippage: 'Slippage', fees: 'Fees',
    deposit: 'Deposit', withdraw: 'Withdraw', perps: 'Perps', spot: 'Spot',
    accountEquity: 'Account Equity', balance: 'Balance',
    unrealizedPnl: 'Unrealized PnL', marginRatio: 'Cross Margin Ratio',
    maintMargin: 'Maintenance Margin', leverage: 'Leverage',
    fundingHistory: 'Funding History', orderHistory: 'Order History',
    openOrders: 'Open Orders', twap: 'TWAP', tradeHistory: 'Trade History',
    balances: 'Balances', viewFeeSchedule: 'View Fee Schedule', filter: 'Filter',
    mark: 'Mark', oracle: 'Oracle', change24h: '24h Change',
    volume24h: '24h Volume', openInterest: 'Open Interest',
    funding: 'Funding', spread: 'Spread', price: 'Price',
    total: 'Total', amount: 'Amount', time: 'Time',
    connectWallet: 'Connect Wallet', indicators: 'Indicators',
  },
  zh: {
    trade: '交易', portfolio: '投资组合', earn: '收益', vaults: '金库',
    staking: '质押', referrals: '推荐', leaderboard: '排行榜',
    outcomes: '预测', faucet: '水龙头',
    more: '更多', connect: '连接钱包', search: '搜索',
    orderBook: '订单簿', trades: '成交', market: '市价',
    limit: '限价', pro: '专业', buyLong: '买入/做多', sellShort: '卖出/做空',
    available: '可用', position: '仓位', size: '数量',
    reduceOnly: '仅减仓', tpSl: '止盈/止损',
    liquidation: '强平价格', orderValue: '订单价值',
    marginReq: '所需保证金', slippage: '滑点', fees: '手续费',
    deposit: '充值', withdraw: '提现', perps: '永续', spot: '现货',
    accountEquity: '账户权益', balance: '余额',
    unrealizedPnl: '未实现盈亏', marginRatio: '保证金率',
    maintMargin: '维持保证金', leverage: '杠杆',
    fundingHistory: '资金费历史', orderHistory: '订单历史',
    openOrders: '当前订单', twap: 'TWAP', tradeHistory: '成交历史',
    balances: '资产', viewFeeSchedule: '查看费率表',
    mark: '标记', oracle: '预言机', change24h: '24h涨跌',
    volume24h: '24h成交量', openInterest: '未平仓量',
    funding: '资金费', spread: '买卖价差', price: '价格',
    total: '总计', amount: '数量', time: '时间',
    connectWallet: '连接钱包', indicators: '指标',
  },
  ja: {
    trade: '取引', portfolio: 'ポートフォリオ', earn: '収益', vaults: 'ボルト',
    staking: 'ステーキング', referrals: '紹介', leaderboard: 'ランキング',
    more: 'その他', connect: '接続', search: '検索',
    orderBook: '注文簿', trades: '約定', market: '成行',
    limit: '指値', pro: 'プロ', buyLong: '買い/ロング', sellShort: '売り/ショート',
    available: '取引可能', position: '現在ポジション', size: '数量',
    reduceOnly: '減倉のみ', tpSl: '利確/損切',
    liquidation: '清算価格', orderValue: '注文額',
    marginReq: '必要証拠金', slippage: 'スリッページ', fees: '手数料',
    deposit: '入金', withdraw: '出金', perps: '無期限', spot: '現物',
    accountEquity: '口座資産', balance: '残高',
    unrealizedPnl: '未確定損益', marginRatio: '証拠金率',
    maintMargin: '維持証拠金', leverage: '口座レバレッジ',
  },
  ko: {
    trade: '거래', portfolio: '포트폴리오', earn: '수익', vaults: '볼트',
    staking: '스테이킹', referrals: '추천', leaderboard: '리더보드',
    more: '더보기', connect: '연결', search: '검색',
    orderBook: '호가창', trades: '체결', market: '시장가',
    limit: '지정가', pro: '프로', buyLong: '매수/롱', sellShort: '매도/숏',
    available: '거래 가능', position: '현재 포지션', size: '수량',
    reduceOnly: '감소만', tpSl: '익절/손절',
    liquidation: '청산 가격', orderValue: '주문 가치',
    marginReq: '필요 마진', slippage: '슬리피지', fees: '수수료',
    deposit: '입금', withdraw: '출금', perps: '무기한', spot: '현물',
    accountEquity: '계정 자산', balance: '잔액',
    unrealizedPnl: '미실현 손익', marginRatio: '마진 비율',
    maintMargin: '유지 마진', leverage: '계정 레버리지',
  },
  es: {
    trade: 'Operar', portfolio: 'Cartera', earn: 'Ganar', vaults: 'Bóvedas',
    staking: 'Staking', referrals: 'Referidos', leaderboard: 'Clasificación',
    more: 'Más', connect: 'Conectar', search: 'Buscar',
    orderBook: 'Libro', trades: 'Operaciones', market: 'Mercado',
    limit: 'Límite', pro: 'Pro', buyLong: 'Comprar/Largo', sellShort: 'Vender/Corto',
    available: 'Disponible', position: 'Posición Actual', size: 'Tamaño',
    reduceOnly: 'Solo Reducir', tpSl: 'TP/SL',
    liquidation: 'Precio Liquid.', orderValue: 'Valor Orden',
    marginReq: 'Margen Requerido', slippage: 'Deslizamiento', fees: 'Comisiones',
    deposit: 'Depositar', withdraw: 'Retirar', perps: 'Perps', spot: 'Spot',
    accountEquity: 'Capital', balance: 'Saldo',
    unrealizedPnl: 'PnL No Realizado', marginRatio: 'Ratio Margen',
    maintMargin: 'Margen Mant.', leverage: 'Apalancamiento',
  },
  fr: {
    trade: 'Trading', portfolio: 'Portfolio', earn: 'Gains', vaults: 'Coffres',
    staking: 'Staking', referrals: 'Parrainage', leaderboard: 'Classement',
    more: 'Plus', connect: 'Connecter', search: 'Rechercher',
    orderBook: 'Carnet', trades: 'Transactions', market: 'Marché',
    limit: 'Limite', pro: 'Pro', buyLong: 'Achat/Long', sellShort: 'Vente/Court',
    available: 'Disponible', position: 'Position Actuelle', size: 'Taille',
    reduceOnly: 'Réduction Uniquement', tpSl: 'TP/SL',
    liquidation: 'Prix Liquid.', orderValue: 'Valeur Ordre',
    marginReq: 'Marge Requise', slippage: 'Glissement', fees: 'Frais',
    deposit: 'Dépôt', withdraw: 'Retrait', perps: 'Perps', spot: 'Spot',
    accountEquity: 'Capital', balance: 'Solde',
    unrealizedPnl: 'PnL Non Réalisé', marginRatio: 'Ratio Marge',
    maintMargin: 'Marge Maint.', leverage: 'Effet Levier',
  },
  de: {
    trade: 'Handel', portfolio: 'Portfolio', earn: 'Verdienen', vaults: 'Tresore',
    staking: 'Staking', referrals: 'Empfehlung', leaderboard: 'Rangliste',
    more: 'Mehr', connect: 'Verbinden', search: 'Suchen',
    orderBook: 'Orderbuch', trades: 'Trades', market: 'Markt',
    limit: 'Limit', pro: 'Pro', buyLong: 'Kaufen/Long', sellShort: 'Verkaufen/Short',
    available: 'Verfügbar', position: 'Aktuelle Position', size: 'Größe',
    reduceOnly: 'Nur Reduzieren', tpSl: 'TP/SL',
    liquidation: 'Liquidationspr.', orderValue: 'Ordervalue',
    marginReq: 'Erforderliche M.', slippage: 'Slippage', fees: 'Gebühren',
    deposit: 'Einzahlen', withdraw: 'Abheben', perps: 'Perps', spot: 'Spot',
    accountEquity: 'Eigenkapital', balance: 'Guthaben',
    unrealizedPnl: 'Nicht Real. PnL', marginRatio: 'Marge Ratio',
    maintMargin: 'Unterhaltsmarge', leverage: 'Hebelwirkung',
  },
  ru: {
    trade: 'Торговля', portfolio: 'Портфель', earn: 'Доход', vaults: 'Хранилища',
    staking: 'Стейкинг', referrals: 'Рефералы', leaderboard: 'Рейтинг',
    more: 'Ещё', connect: 'Подключить', search: 'Поиск',
    orderBook: 'Стакан', trades: 'Сделки', market: 'Рынок',
    limit: 'Лимит', pro: 'Про', buyLong: 'Купить/Лонг', sellShort: 'Продать/Шорт',
    available: 'Доступно', position: 'Текущая Поз.', size: 'Размер',
    reduceOnly: 'Только Уменьш.', tpSl: 'TP/SL',
    liquidation: 'Цена Ликв.', orderValue: 'Сумма Ордера',
    marginReq: 'Треб. Маржа', slippage: 'Проскальз.', fees: 'Комиссии',
    deposit: 'Внести', withdraw: 'Вывести', perps: 'Бессроч.', spot: 'Спот',
    accountEquity: 'Капитал', balance: 'Баланс',
    unrealizedPnl: 'Нереал. PnL', marginRatio: 'Коэф. Маржи',
    maintMargin: 'Поддерж. Маржа', leverage: 'Плечо',
  },
  tr: {
    trade: 'Al-Sat', portfolio: 'Portföy', earn: 'Kazan', vaults: 'Kasalar',
    staking: 'Staking', referrals: 'Referans', leaderboard: 'Sıralama',
    more: 'Daha', connect: 'Bağlan', search: 'Ara',
    orderBook: 'Emir Defteri', trades: 'İşlemler', market: 'Piyasa',
    limit: 'Limit', pro: 'Pro', buyLong: 'Al/Long', sellShort: 'Sat/Short',
    available: 'Kullanılabilir', position: 'Mevcut Poz.', size: 'Büyüklük',
    reduceOnly: 'Sadece Azalt', tpSl: 'TP/SL',
    liquidation: 'Likid. Fiyatı', orderValue: 'Emir Değeri',
    marginReq: 'Gerekli Marj', slippage: 'Kayma', fees: 'Ücretler',
    deposit: 'Yatır', withdraw: 'Çek', perps: 'Sürekli', spot: 'Spot',
    accountEquity: 'Hesap Değeri', balance: 'Bakiye',
    unrealizedPnl: 'Gerçekleşmemiş PnL', marginRatio: 'Marj Oranı',
    maintMargin: 'Bakım Marjı', leverage: 'Kaldıraç',
  },
  vi: {
    trade: 'Giao dịch', portfolio: 'Danh mục', earn: 'Thu nhập', vaults: 'Kho',
    staking: 'Staking', referrals: 'Giới thiệu', leaderboard: 'Bảng xếp hạng',
    more: 'Thêm', connect: 'Kết nối', search: 'Tìm kiếm',
    orderBook: 'Sổ lệnh', trades: 'Giao dịch', market: 'Thị trường',
    limit: 'Giới hạn', pro: 'Pro', buyLong: 'Mua/Long', sellShort: 'Bán/Short',
    available: 'Khả dụng', position: 'Vị thế Hiện tại', size: 'Kích thước',
    reduceOnly: 'Chỉ Giảm', tpSl: 'TP/SL',
    liquidation: 'Giá Thanh lý', orderValue: 'Giá trị Lệnh',
    marginReq: 'Ký quỹ Yêu cầu', slippage: 'Trượt giá', fees: 'Phí',
    deposit: 'Nạp', withdraw: 'Rút', perps: 'Vĩnh viễn', spot: 'Giao ngay',
    accountEquity: 'Vốn Tài khoản', balance: 'Số dư',
    unrealizedPnl: 'Lãi/lỗ Chưa TH', marginRatio: 'Tỷ lệ Ký quỹ',
    maintMargin: 'Ký quỹ Duy trì', leverage: 'Đòn bẩy',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.documentElement.lang = l;
  }, []);

  const t = useCallback((key: string): string => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS.en[key] || key;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, labels: LANG_LABELS }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
