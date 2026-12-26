export type Lang = 'ru' | 'en';

export interface ChannelItem {
  id: string;
  tag: string;
  title: string;
  handle: string;
  url: string;
  metric: string;
  metricLabel: { ru: string; en: string };
  secondaryMetric?: string;
  description: { ru: string; en: string };
  highlights: { ru: string[]; en: string[] };
  cta: { ru: string; en: string };
  hot?: boolean;
  extraLink?: { label: { ru: string; en: string }; url: string };
}

export interface SocialItem {
  id: 'x' | 'threads';
  platform: string;
  handle: string;
  url: string;
  badge: string;
  stats: string;
  description: { ru: string; en: string };
  cta: { ru: string; en: string };
}

export interface AdFormat {
  id: string;
  name: { ru: string; en: string };
  duration: { ru: string; en: string };
  desc: { ru: string; en: string };
  tag?: { ru: string; en: string };
}

export interface PartnerItem {
  name: string;
  category: 'wallets' | 'exchanges' | 'prop';
  perk: { ru: string; en: string };
  url: string;
  badge: string;
  featured?: boolean;
}

export const CONTACTS = {
  adManager: {
    handle: '@manaxer2',
    url: 'https://t.me/manaxer2',
  },
  keshaTg: {
    handle: '@keshaaa46',
    url: 'https://t.me/keshaaa46',
  },
  keshaX: {
    handle: '@Keshaaa46',
    url: 'https://x.com/Keshaaa46',
  },
  keshaThreads: {
    handle: '@ludikkeshaaa',
    url: 'https://www.threads.net/@ludikkeshaaa',
  },
  mainChannel: {
    handle: '@bitochekvko',
    url: 'https://t.me/bitochekvko',
    tgstat: 'https://tgstat.ru/channel/@bitochekvko',
  },
  mainChat: {
    handle: '@chatbitochekvko',
    url: 'https://t.me/chatbitochekvko',
  },
  ludoChannel: {
    handle: '@ludikkeshaaa',
    url: 'https://t.me/ludikkeshaaa',
  },
  notcoinChannel: {
    handle: '@notcoin_russia_ruchanal',
    url: 'https://t.me/notcoin_russia_ruchanal',
  },
  workChannel: {
    handle: '@workincrypton',
    url: 'https://t.me/workincrypton',
  },
  bitochekDao: {
    handle: 'Bitochek ADS DAO',
    url: 'https://t.me/+lLWJ79uDylgzMTA0',
  },
};

export const CHANNELS: ChannelItem[] = [
  {
    id: 'bitochekvko',
    tag: 'FLAGSHIP CHANNEL',
    title: 'Биточек в кошелёчек',
    handle: '@bitochekvko',
    url: CONTACTS.mainChannel.url,
    metric: '39.7K',
    metricLabel: { ru: 'подписчиков', en: 'subscribers' },
    secondaryMetric: '1.5K–3K views / 24h',
    description: {
      ru: 'Главный крипто-канал сетки: аналитика рынка, дропы, тестнеты, проп-трейдинг, AI-инструменты и нативные рекламные интеграции.',
      en: 'Flagship crypto & AI Telegram channel: market analysis, airdrops, testnets, prop trading, AI tools, and high-trust native integrations.',
    },
    highlights: {
      ru: [
        'Живая платёжеспособная крипто-аудитория (СНГ + Global)',
        'Открытая статистика в TGStat без накруток',
        'Высокое доверие к авторским обзорам и нативным постам',
      ],
      en: [
        'Organic, active CIS & Global Web3 audience',
        'Publicly verified analytics on TGStat',
        'High engagement on native product reviews',
      ],
    },
    cta: { ru: 'Открыть канал', en: 'Open Channel' },
    hot: true,
    extraLink: {
      label: { ru: 'Статистика TGStat', en: 'TGStat Analytics' },
      url: CONTACTS.mainChannel.tgstat,
    },
  },
  {
    id: 'notcoin-russia',
    tag: 'TELEGRAM MINI APPS',
    title: 'Notcoin Russia',
    handle: '@notcoin_russia_ruchanal',
    url: CONTACTS.notcoinChannel.url,
    metric: 'Mini Apps',
    metricLabel: { ru: 'TON & Telegram экосистема', en: 'TON & Telegram ecosystem' },
    secondaryMetric: 'TMA · Airdrops · TON',
    description: {
      ru: 'Канал об актуальных Mini Apps в Telegram: разборы новых приложений, дропов, экосистемы TON и активностей с максимальной отдачей.',
      en: 'Dedicated channel covering trending Telegram Mini Apps, TON ecosystem launches, and active Web3 campaigns.',
    },
    highlights: {
      ru: [
        'Целевая аудитория пользователей Telegram Mini Apps и TON',
        'Отлично конвертит трафик в боты, игры и Web3-приложения',
        'Активное комьюнити и собственный чат канала',
      ],
      en: [
        'Targeted audience of active Telegram Mini App & TON users',
        'Strong conversion for Telegram bots, games, and Web3 apps',
        'Engaged community with dedicated channel chat',
      ],
    },
    cta: { ru: 'Открыть канал', en: 'Open Channel' },
  },
  {
    id: 'workincrypton',
    tag: 'CRYPTO WORK & CULTURE',
    title: 'Workаю в Cryptовалюте',
    handle: '@workincrypton',
    url: CONTACTS.workChannel.url,
    metric: 'Web3',
    metricLabel: { ru: 'работа и будни в крипте', en: 'crypto work & culture' },
    secondaryMetric: 'Crypto · Memes · Alpha',
    description: {
      ru: '— Вы хакер? — Нет. Я работаю в криптовалюте. Канал про будни, заработок, тренды и живую культуру Web3.',
      en: '— Are you a hacker? — No, I work in crypto. Channel about Web3 work, earning opportunities, and crypto culture.',
    },
    highlights: {
      ru: [
        'Вовлечённая аудитория, которая реально зарабатывает в Web3',
        'Нативная подача и высокий отклик на партнёрские интеграции',
        'Идеально для сервисов, бирж и Web3-проектов',
      ],
      en: [
        'Engaged audience actively working and earning in Web3',
        'Native editorial tone with strong response rates',
        'Great fit for exchanges, tools, and Web3 startups',
      ],
    },
    cta: { ru: 'Открыть канал', en: 'Open Channel' },
  },
  {
    id: 'ludo',
    tag: 'TRADING JOURNAL',
    title: 'ЛУДОпреключения с Кешей',
    handle: '@ludikkeshaaa',
    url: CONTACTS.ludoChannel.url,
    metric: '380+',
    metricLabel: { ru: 'активных трейдеров', en: 'active traders' },
    secondaryMetric: 'Futures · Prop · PnL',
    description: {
      ru: 'Дневник высокорисковых сделок, фьючерсов, проп-челленджей и реального трейдинга без рисованных скриншотов.',
      en: 'Unfiltered high-risk trading journal covering leveraged positions, prop-trading challenges, and real PnL.',
    },
    highlights: {
      ru: [
        'Максимально вовлечённая аудитория активных трейдеров',
        'Идеально подходит для бирж, проп-компаний и торговых терминалов',
        'Честный формат без фейковых сигналов',
      ],
      en: [
        'Highly concentrated audience of active futures & prop traders',
        'Ideal fit for CEXs, prop firms, and trading terminals',
        'Transparent, no-hype format',
      ],
    },
    cta: { ru: 'Открыть канал', en: 'Open Channel' },
  },
];

export const SOCIALS: SocialItem[] = [
  {
    id: 'x',
    platform: 'X (Twitter)',
    handle: '@Keshaaa46',
    url: CONTACTS.keshaX.url,
    badge: 'VERIFIED · CRYPTO & AI',
    stats: '6.9K+ постов · 1.4K+ фолловеров',
    description: {
      ru: 'Международный вектор, крипто-треды, тесты новых AI-инструментов, цель 0.1 BTC и прямые контакты с глобальными Web3-командами.',
      en: 'Global Web3 presence, crypto threads, hands-on AI tool reviews, 0.1 BTC mission, and direct outreach with international founders.',
    },
    cta: { ru: 'Открыть X (Twitter)', en: 'Open X Profile' },
  },
  {
    id: 'threads',
    platform: 'Threads',
    handle: '@ludikkeshaaa',
    url: CONTACTS.keshaThreads.url,
    badge: 'SHORT-FORM & MEDIA',
    stats: 'Живые мысли · Крипта · Лайф',
    description: {
      ru: 'Короткие заметки про рынок, закупки рекламы в Telegram, медиабизнес и повседневные инсайты без формальностей.',
      en: 'Short-form takes on crypto markets, Telegram media buying, and everyday insights without the fluff.',
    },
    cta: { ru: 'Открыть Threads', en: 'Open Threads' },
  },
];

export const AD_PLACEMENTS = [
  { id: 'buying', label: { ru: 'Закуп рекламы под ключ (ADS DAO)', en: 'Turnkey Crypto Ad Buying (ADS DAO)' } },
  { id: 'main', label: { ru: 'Биточек в кошелёчек (39.7K)', en: 'Bitochek Main Channel (39.7K)' } },
  { id: 'network', label: { ru: 'Сетка каналов (Биточек + Notcoin + Work)', en: 'Channel Network (Bitochek + Notcoin + Work)' } },
  { id: 'bundle', label: { ru: 'Комплекс: Все каналы + X + ADS DAO', en: 'Full Stack: All Channels + X + ADS DAO' } },
];

export const AD_FORMATS: AdFormat[] = [
  {
    id: 'ad-buying',
    name: { ru: 'Закуп рекламы под ваш проект', en: 'Turnkey Ad Buying Campaign' },
    duration: { ru: 'Подбор сетки каналов + контроль выхода', en: 'Channel sourcing + full management' },
    desc: {
      ru: 'Подбираем чистые крипто-каналы без ботов, договариваемся о лучших ценах через Bitochek ADS DAO и ведём трафик под ключ.',
      en: 'We source verified bot-free crypto channels, negotiate direct rates via Bitochek ADS DAO, and manage your entire campaign.',
    },
    tag: { ru: 'Под ключ', en: 'Turnkey' },
  },
  {
    id: 'native',
    name: { ru: 'Нативный разбор в @bitochekvko', en: 'Native Deep-Dive (@bitochekvko)' },
    duration: { ru: 'Авторский текст + закреп', en: 'Author-written + pin' },
    desc: {
      ru: 'Лично тестируем продукт и пишем живой пост в фирменном стиле канала — максимальная конверсия в регистрации и депозиты.',
      en: 'Hands-on product test written in the channel’s authentic voice for maximum conversion.',
    },
    tag: { ru: 'Топ ROI', en: 'Best ROI' },
  },
  {
    id: '1-24',
    name: { ru: 'Стандарт 1/24', en: 'Standard 1/24' },
    duration: { ru: '1 час в топе / 24 часа в ленте', en: '1h top / 24h in feed' },
    desc: {
      ru: 'Быстрый тест гипотезы, анонс листинга, дропа или Telegram Mini App.',
      en: 'Fast traffic test, listing alert, airdrop, or Telegram Mini App push.',
    },
  },
  {
    id: '2-48',
    name: { ru: 'Расширенный 2/48 + Пакет', en: 'Extended 2/48 + Bundle' },
    duration: { ru: '2 часа в топе / серия из 3 постов', en: '2h top / 3-post series' },
    desc: {
      ru: 'Усиленный охват по ядру аудитории с серией касаний под запуск токена или турнир.',
      en: 'Multi-touch coverage across the core audience for token launches or trading competitions.',
    },
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    name: 'Antarctic Wallet',
    category: 'wallets',
    perk: {
      ru: 'Оформление зарубежных карт и удобная оплата криптовалютой по всему миру прямо в Telegram.',
      en: 'Foreign bank cards and seamless everyday crypto payments directly in Telegram.',
    },
    url: 'https://t.me/antarctic_wallet_bot/app?startapp=ref_fc83c4adb4',
    badge: 'ЗАРУБЕЖНЫЕ КАРТЫ',
    featured: true,
  },
  {
    name: 'Bybit',
    category: 'exchanges',
    perk: {
      ru: 'Основная криптобиржа · партнёрские бонусы к депозиту и скидки на торговые комиссии.',
      en: 'Primary crypto exchange · partner deposit bonuses and trading fee discounts.',
    },
    url: 'https://partner.bybit.com/b/94941',
    badge: 'CEX',
  },
  {
    name: 'BingX',
    category: 'exchanges',
    perk: {
      ru: 'Фьючерсы, спот, копитрейдинг и регулярные промо-акции для участников комьюнити.',
      en: 'Futures, spot, copy-trading, and regular community promos.',
    },
    url: 'https://bingx.com/invite/ORYHGX',
    badge: 'CEX',
  },
  {
    name: 'Walt',
    category: 'wallets',
    perk: {
      ru: 'Удобный криптокошелёк в Telegram для быстрых переводов и работы с активами.',
      en: 'Fast, convenient Telegram crypto wallet for everyday transfers and asset management.',
    },
    url: 'https://telegram.me/walt/start?startapp=ref-2-BITOCHEK',
    badge: 'WALLET / TG',
  },
  {
    name: 'Hash Hedge',
    category: 'prop',
    perk: {
      ru: 'Крипто проп-трейдинг · челленджи с финансируемым капиталом для активных трейдеров.',
      en: 'Crypto prop trading · funded trading challenges for active traders.',
    },
    url: 'https://hashhedge.com/?fpr=4tbkqs',
    badge: 'PROP',
  },
];
