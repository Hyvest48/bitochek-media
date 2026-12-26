import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Radio,
  Smartphone,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { CHANNELS, CONTACTS, SOCIALS, type ChannelItem, type Lang } from '../data/content';

interface EcosystemBentoProps {
  lang: Lang;
}

const iconMap: Record<string, typeof TrendingUp> = {
  bitochekvko: TrendingUp,
  'notcoin-russia': Smartphone,
  workincrypton: Briefcase,
  ludo: BarChart3,
};

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function EcosystemBento({ lang }: EcosystemBentoProps) {
  const [selectedChannel, setSelectedChannel] = useState<ChannelItem | null>(null);

  useEffect(() => {
    if (!selectedChannel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedChannel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedChannel]);

  return (
    <>
      {/* 01 / TELEGRAM CHANNELS (3 main channels + chat bar + interactive preview modal like leanhustle.net) */}
      <section id="channels" className="border-b border-[#F5E0C3]/[0.08] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C68642]/30 bg-[#15110E] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5A623]">
              <Radio className="h-3 w-3" />
              {lang === 'ru' ? '01 / TELEGRAM-КАНАЛЫ' : '01 / TELEGRAM CHANNELS'}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-[#F5F3EF] sm:text-4xl">
              {lang === 'ru' ? 'Мои площадки' : 'Core Channel Network'}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#9E968D]">
              {lang === 'ru'
                ? 'Четыре крипто-канала сетки «Биточек Медиа». Нажмите на любую карточку, чтобы посмотреть детали и метрики.'
                : 'Four crypto channels in the Bitochek Media network. Click any card to inspect details and stats.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CHANNELS.map((ch, idx) => {
              const Icon = iconMap[ch.id] ?? TrendingUp;
              const cardInner = (
                <div
                  onMouseMove={handleSpotlightMove}
                  onClick={() => setSelectedChannel(ch)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedChannel(ch);
                    }
                  }}
                  className={`${
                    ch.hot ? 'hot-border-inner' : 'glass-card'
                  } flex h-full cursor-pointer flex-col justify-between rounded-2xl p-6 text-left`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C68642]/40 bg-[#1A1410] text-[#F5A623]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-[#F5E0C3]/[0.1] bg-[#090807]/70 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#9E968D]">
                        {ch.handle}
                      </span>
                    </div>

                    <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5A623]">
                      {ch.tag}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F5F3EF]">
                      {ch.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-mono text-2xl font-bold text-[#F5A623] tabular-nums">
                        {ch.metric}
                      </span>
                      <span className="text-xs text-[#9E968D]">{ch.metricLabel[lang]}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#9E968D]">
                      {ch.description[lang]}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F5E0C3]/[0.08] pt-4">
                    <span className="font-mono text-xs font-medium text-[#F5F3EF]">
                      {lang === 'ru' ? 'Подробнее' : 'Inspect'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#F5A623]">
                      <span>{ch.cta[lang]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              );

              return (
                <motion.div
                  key={ch.id}
                  initial={{ opacity: 0.25, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={ch.hot ? 'hot-border rounded-2xl p-[2px]' : ''}
                >
                  {cardInner}
                </motion.div>
              );
            })}
          </div>

          {/* Wide Community Chat bar (inspired by leanhustle.net wide bottom CTA) */}
          <a
            href={CONTACTS.mainChat.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={handleSpotlightMove}
            className="glass-card mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl px-6 py-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C68642]/35 bg-[#1A1410] text-[#F5A623]">
                <MessageSquare className="h-4 w-4" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-bold text-[#F5F3EF]">
                    {lang === 'ru' ? 'Чат «Биточек в кошелёчек»' : 'Bitochek Community Chat'}
                  </span>
                  <span className="rounded bg-[#22C55E]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#22C55E]">
                    3.8K · ~450 online
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#9E968D]">
                  {lang === 'ru'
                    ? 'Живое обсуждение рынка 24/7 со строгой модерацией без спама и скама · @chatbitochekvko'
                    : 'Strictly moderated 24/7 crypto discussion with zero spam · @chatbitochekvko'}
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#F5A623]/40 bg-[#F5A623]/10 px-3.5 py-2 font-mono text-xs font-semibold text-[#F5A623]">
              <span>{lang === 'ru' ? 'Зайти в чат' : 'Join Chat'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </section>

      {/* 02 / ADVERTISING DAO — BITOCHEK ADS DAO (Dedicated featured section per Kesha's voice notes) */}
      <section id="dao" className="border-b border-[#F5E0C3]/[0.08] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5A623]/40 bg-[#1A140F] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5A623]">
              <Sparkles className="h-3 w-3" />
              {lang === 'ru' ? '02 / РЕКЛАМНОЕ DAO' : '02 / ADVERTISING DAO'}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-[#F5F3EF] sm:text-4xl">
              Bitochek ADS DAO
            </h2>
          </div>

          <div className="hot-border rounded-3xl p-[2px]">
            <div className="hot-border-inner grid grid-cols-1 items-center gap-8 rounded-[22px] p-7 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#F5A623]">
                  <span>ADS COLLECTIVE</span>
                  <span>•</span>
                  <span>CRYPTO TELEGRAM BUYING</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-[#F5F3EF] sm:text-3xl">
                  {lang === 'ru'
                    ? 'Рекламная ADS-даошка для админов и крипто-проектов'
                    : 'Dedicated Advertising DAO for Web3 Projects & Channel Admins'}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#9E968D] sm:text-base">
                  {lang === 'ru'
                    ? 'Закрытая инфраструктура для системного закупа рекламы в крипто-Telegram: проверенная база живых каналов, прямые условия без лишних посредников, совместные пулы и аналитика эффективности.'
                    : 'A dedicated crypto ad-buying collective: vetted bot-free Telegram channels, direct admin pricing without middlemen, campaign coordination, and transparent analytics.'}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-[#D6CFC7] sm:grid-cols-2">
                  {[
                    lang === 'ru' ? 'Закуп рекламы под ключ в крипте' : 'Turnkey crypto ad buying',
                    lang === 'ru' ? 'Только проверенные живые каналы' : 'Vetted organic channels only',
                    lang === 'ru' ? 'Прямые контакты админов' : 'Direct channel admin access',
                    lang === 'ru' ? 'Прозрачный отчёт по выходам' : 'Transparent placement reports',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5A623]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={CONTACTS.bitochekDao.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F5A623] px-6 py-3 text-sm font-semibold text-[#090807] transition-all hover:bg-[#FBBF24]"
                  >
                    <span>{lang === 'ru' ? 'Вступить в Bitochek ADS DAO' : 'Join Bitochek ADS DAO'}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={CONTACTS.adManager.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#F5E0C3]/15 bg-[#1A1511] px-5 py-3 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#F5A623]/60"
                  >
                    <span>{lang === 'ru' ? 'Заказать закуп (@manaxer2)' : 'Book Buying (@manaxer2)'}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#F5A623]" />
                  </a>
                </div>
              </div>

              {/* Right visual stats column inside DAO showcase */}
              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                {[
                  {
                    k: 'ADS',
                    v: lang === 'ru' ? 'Закуп под ключ' : 'Turnkey Buying',
                    sub: lang === 'ru' ? 'Биржи, Web3, Mini Apps' : 'CEXs, Web3, Mini Apps',
                  },
                  {
                    k: '0%',
                    v: lang === 'ru' ? 'Ботов и накрутки' : 'Zero Botted Traffic',
                    sub: lang === 'ru' ? 'Проверка по TGStat' : 'TGStat Audited',
                  },
                  {
                    k: '24/7',
                    v: lang === 'ru' ? 'Быстрый запуск' : 'Fast Execution',
                    sub: lang === 'ru' ? 'Связь через @manaxer2' : 'Direct via @manaxer2',
                  },
                  {
                    k: 'DAO',
                    v: lang === 'ru' ? 'Прямой нетворк' : 'Direct Network',
                    sub: lang === 'ru' ? 'Админы и закупщики' : 'Admins & Buyers',
                  },
                ].map((box) => (
                  <div
                    key={box.k}
                    className="rounded-2xl border border-[#F5E0C3]/[0.1] bg-[#090807]/80 p-4"
                  >
                    <div className="font-mono text-xl font-bold text-[#F5A623]">{box.k}</div>
                    <div className="mt-1.5 text-xs font-semibold text-[#F5F3EF]">{box.v}</div>
                    <div className="mt-0.5 text-[11px] text-[#9E968D]">{box.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 / SOCIALS: X (TWITTER) & THREADS (Centered 2-col max-w-4xl adapted from leanhustle.net) */}
      <section id="socials" className="border-b border-[#F5E0C3]/[0.08] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C68642]/30 bg-[#15110E] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5A623]">
              {lang === 'ru' ? '03 / СОЦИАЛЬНЫЕ СЕТИ' : '03 / SOCIAL MEDIA'}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-[#F5F3EF] sm:text-4xl">
              X (Twitter) &amp; Threads
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#9E968D]">
              {lang === 'ru'
                ? 'Личный медиа-контур за пределами Telegram: крипто-треды, тесты AI, мысли по рынку и нетворкинг.'
                : 'Media presence beyond Telegram: crypto threads, AI tool tests, market takes, and direct networking.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SOCIALS.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleSpotlightMove}
                className="glass-card group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C68642]/40 bg-[#1A1410] font-display text-lg font-bold text-[#F5A623]">
                      {soc.id === 'x' ? '𝕏' : '@'}
                    </span>
                    <span className="rounded-md border border-[#F5E0C3]/[0.1] bg-[#090807]/70 px-2.5 py-1 font-mono text-[10px] text-[#9E968D]">
                      {soc.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#F5F3EF] group-hover:text-[#F5A623] transition-colors">
                    {soc.platform}
                  </h3>
                  <div className="mt-1 flex items-center gap-2 font-mono text-xs text-[#F5A623]">
                    <span>{soc.handle}</span>
                    <span className="text-[#3E3328]">•</span>
                    <span className="text-[#9E968D]">{soc.stats}</span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#9E968D]">
                    {soc.description[lang]}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#F5E0C3]/[0.08] pt-4 font-mono text-xs font-semibold text-[#F5A623]">
                  <span>{soc.cta[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Channel Preview Modal (adapted from leanhustle.net #chmodal) */}
      {selectedChannel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="channel-modal-title"
          onClick={() => setSelectedChannel(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[#C68642]/40 bg-[#13110F] p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5A623]">
                  {selectedChannel.tag} · {selectedChannel.handle}
                </span>
                <h3
                  id="channel-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#F5F3EF]"
                >
                  {selectedChannel.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedChannel(null)}
                className="rounded-lg border border-[#2B241E] bg-[#1B1714] p-2 text-[#9E968D] hover:text-[#F5F3EF]"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-3 rounded-xl border border-[#2B241E] bg-[#090807] px-4 py-3">
              <span className="font-mono text-2xl font-bold text-[#F5A623] tabular-nums">
                {selectedChannel.metric}
              </span>
              <span className="text-xs text-[#9E968D]">{selectedChannel.metricLabel[lang]}</span>
              {selectedChannel.secondaryMetric && (
                <span className="ml-auto rounded bg-[#1B1714] px-2 py-0.5 font-mono text-[11px] text-[#D6CFC7]">
                  {selectedChannel.secondaryMetric}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#9E968D]">
              {selectedChannel.description[lang]}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-[#D6CFC7]">
              {selectedChannel.highlights[lang].map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={selectedChannel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F5A623] px-4 py-2.5 text-sm font-semibold text-[#090807] hover:bg-[#FBBF24]"
              >
                <span>{selectedChannel.cta[lang]}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              {selectedChannel.extraLink && (
                <a
                  href={selectedChannel.extraLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B241E] bg-[#1B1714] px-4 py-2.5 font-mono text-xs text-[#F5F3EF] hover:border-[#F5A623]/60"
                >
                  <span>{selectedChannel.extraLink.label[lang]}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#F5A623]" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
