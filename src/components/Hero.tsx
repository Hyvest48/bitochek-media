import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CONTACTS, type Lang } from '../data/content';
import { AmbientCanvas } from './AmbientCanvas';

interface HeroProps {
  lang: Lang;
  lite: boolean;
}

export function Hero({ lang, lite }: HeroProps) {
  const stats = [
    { value: '39.7K+', label: lang === 'ru' ? 'Подписчиков в TG' : 'TG Subscribers' },
    { value: '3.8K', label: lang === 'ru' ? 'Участников в чате' : 'Active Chat' },
    { value: 'ADS DAO', label: lang === 'ru' ? 'Закуп рекламы' : 'Crypto Ad Buying' },
    { value: '@manaxer2', label: lang === 'ru' ? 'Менеджер по рекламе' : 'Ad Manager' },
  ];

  return (
    <section className="relative overflow-hidden border-b border-[#F5E0C3]/[0.08] py-14 sm:py-20 lg:py-24">
      {!lite && <AmbientCanvas />}

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        {/* Live status badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#C68642]/35 bg-[#15110E]/90 px-4 py-1.5 text-xs backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
          <span className="font-mono text-[#F5F3EF]">
            {lang === 'ru' ? 'Открыт к закупу рекламы в крипте' : 'Open for crypto ad buying'}
          </span>
          <span className="text-[#3E3328]">|</span>
          <a
            href={CONTACTS.adManager.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono font-semibold text-[#F5A623] hover:underline"
          >
            @manaxer2
          </a>
        </motion.div>

        {/* Centered emblem lockup adapted from leanhustle.net: floating Bitochek wallet + rotating orbital text ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-8 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64"
        >
          {/* Rotating orbital text ring */}
          <svg
            viewBox="0 0 260 260"
            className="orbit-ring pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <path
                id="bitochekOrbit"
                d="M 130, 130 m -106, 0 a 106,106 0 1,1 212,0 a 106,106 0 1,1 -212,0"
              />
            </defs>
            <text
              fill="#F5A623"
              fillOpacity="0.62"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="5.6"
              fontWeight="600"
            >
              <textPath href="#bitochekOrbit" startOffset="0%">
                BITOCHEK MEDIA • ADS DAO • CRYPTO TELEGRAM •
              </textPath>
            </text>
          </svg>

          {/* Subtle golden halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-8 rounded-full bg-[#F5A623]/15 blur-2xl"
          />

          {/* Floating leather wallet + gold Bitcoin emblem */}
          <div className="wallet-float relative h-40 w-40 overflow-hidden rounded-full border border-[#C68642]/45 bg-[#090807] p-1.5 shadow-[0_0_50px_rgba(245,166,35,0.16)] sm:h-44 sm:w-44">
            <img
              src="/bitochek-wallet.jpg"
              alt="Биточек Медиа — кожаный кошелёк с золотыми монетами Bitcoin"
              className="wallet-mask h-full w-full rounded-full object-cover"
            />
          </div>
        </motion.div>

        {/* Display title */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F3EF] sm:text-5xl lg:text-6xl"
        >
          {lang === 'ru' ? (
            <>
              БИТОЧЕК <span className="text-[#F5A623]">МЕДИА</span>
            </>
          ) : (
            <>
              BITOCHEK <span className="text-[#F5A623]">MEDIA</span>
            </>
          )}
        </motion.h1>

        {/* Authentic positioning from Kesha's voice note */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-[#9E968D] sm:text-lg"
        >
          {lang === 'ru'
            ? 'Администрирую Telegram-каналы и занимаюсь закупом рекламы под ваш проект в крипте. Собственная сетка каналов, рекламное Bitochek ADS DAO и живая Web3-аудитория.'
            : 'Managing crypto Telegram channels and running targeted Web3 ad buying campaigns for your project. Owned channel network, Bitochek ADS DAO, and organic crypto reach.'}
        </motion.p>

        {/* Primary & secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#mediakit"
            className="hot-border inline-flex rounded-xl p-[2px] transition-transform hover:scale-[1.02]"
          >
            <span className="hot-border-inner inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F5F3EF]">
              <span>{lang === 'ru' ? 'Закупить рекламу' : 'Launch Ad Campaign'}</span>
              <ArrowUpRight className="h-4 w-4 text-[#F5A623]" />
            </span>
          </a>

          <a
            href={CONTACTS.bitochekDao.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[#F5F3EF]"
          >
            <Sparkles className="h-4 w-4 text-[#F5A623]" />
            <span>Bitochek ADS DAO</span>
            <ArrowUpRight className="h-4 w-4 text-[#9E968D]" />
          </a>
        </motion.div>

        {/* 4 Glass Stat Pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26 }}
          className="mt-12 grid w-full grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="glass-card rounded-2xl px-4 py-4 text-center">
              <div className="font-mono text-lg font-bold text-[#F5A623] tabular-nums sm:text-xl">
                {s.value}
              </div>
              <div className="mt-1 text-[11px] text-[#9E968D]">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
