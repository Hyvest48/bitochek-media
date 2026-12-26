import { ArrowUpRight, Check, Copy, ShieldCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CONTACTS, type Lang } from '../data/content';
import type { LegalTab } from './LegalModals';

const CURRENT_YEAR = new Date().getFullYear();

interface AntiScamFooterProps {
  lang: Lang;
  onOpenLegal: (tab: LegalTab) => void;
}

export function AntiScamFooter({ lang, onOpenLegal }: AntiScamFooterProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyHandle = async (handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
      setCopiedKey(handle);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const contactButtons = [
    {
      label: lang === 'ru' ? 'Закуп рекламы / Сотрудничество?' : 'Ad Buying & Partnerships?',
      sub: '@manaxer2',
      url: CONTACTS.adManager.url,
    },
    {
      label: lang === 'ru' ? 'Рекламное Bitochek ADS DAO' : 'Join Bitochek ADS DAO',
      sub: 'Telegram Invite',
      url: CONTACTS.bitochekDao.url,
    },
    {
      label: lang === 'ru' ? 'Личный контакт админа' : 'Admin Direct Telegram',
      sub: '@keshaaa46',
      url: CONTACTS.keshaTg.url,
    },
    {
      label: 'X (Twitter) & Threads',
      sub: '@Keshaaa46',
      url: CONTACTS.keshaX.url,
    },
  ];

  return (
    <footer id="contacts" className="border-t border-[#F5E0C3]/[0.08] bg-[#090807] pt-20 pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Giant asymmetric CONTACTS block adapted from leanhustle.net */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5A623]">
              {lang === 'ru' ? '06 / СВЯЗЬ И ВЕРИФИКАЦИЯ' : '06 / CONTACTS & VERIFICATION'}
            </span>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-[#F5F3EF] sm:text-6xl lg:text-7xl">
              {lang === 'ru' ? 'КОНТАКТЫ' : 'CONTACTS'}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#9E968D]">
              {lang === 'ru'
                ? 'По размещению в каналах и закупу рекламы под ваш крипто-проект — пишите напрямую менеджеру @manaxer2. Мы никогда не пишем первыми с предложением раскрутки депозитов.'
                : 'For channel placements and turnkey crypto ad buying, message @manaxer2 directly. We never DM first with investment schemes.'}
            </p>
          </div>

          {/* Crisp rectangular action stack (leanhustle.net signature) */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {contactButtons.map((btn) => (
              <a
                key={btn.label}
                href={btn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-[4px] border border-[#F5E0C3]/[0.14] bg-[#13110F] px-4 py-3.5 transition-all hover:border-[#F5A623] hover:bg-[#1B1612]"
              >
                <div>
                  <div className="text-sm font-semibold text-[#F5F3EF] group-hover:text-[#F5A623] transition-colors">
                    {btn.label}
                  </div>
                  <div className="font-mono text-[11px] text-[#9E968D]">{btn.sub}</div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9E968D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5A623]" />
              </a>
            ))}
          </div>
        </div>

        {/* Full-width glowing .hot-border CTA (adapted from leanhustle.net giant bottom CTA) */}
        <a
          href={CONTACTS.adManager.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hot-border mt-10 block rounded-2xl p-[2px] transition-transform hover:scale-[1.005]"
        >
          <span className="hot-border-inner flex items-center justify-between gap-4 rounded-[14px] px-6 py-6 sm:px-8 sm:py-7">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5A623]">
                {lang === 'ru' ? 'ПРЯМОЙ ЗАКУП РЕКЛАМЫ' : 'DIRECT CRYPTO AD BUYING'}
              </div>
              <div className="mt-1 font-display text-lg font-extrabold uppercase text-[#F5F3EF] sm:text-2xl">
                {lang === 'ru' ? 'ЗАПУСТИТЬ РЕКЛАМУ ЧЕРЕЗ @MANAXER2' : 'LAUNCH CAMPAIGN VIA @MANAXER2'}
              </div>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5A623] text-[#090807]">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </span>
        </a>

        {/* Compact Anti-Scam handle verification strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22C55E]/25 bg-[#111310] px-4 py-3 text-xs">
          <div className="flex items-center gap-2 text-[#22C55E]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span className="font-mono font-semibold">ANTI-SCAM:</span>
            <span className="text-[#9E968D]">
              {lang === 'ru' ? 'Сверяйте точные юзернеймы перед оплатой' : 'Verify exact handles before paying'}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[CONTACTS.adManager.handle, CONTACTS.keshaTg.handle].map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => copyHandle(h)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#2B241E] bg-[#090807] px-2.5 py-1 font-mono text-xs text-[#F5F3EF] hover:border-[#F5A623]"
              >
                <span>{h}</span>
                {copiedKey === h ? (
                  <Check className="h-3 w-3 text-[#22C55E]" />
                ) : (
                  <Copy className="h-3 w-3 text-[#9E968D]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Legal & Compliance Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-[#F5E0C3]/[0.08] pt-6 text-xs text-[#9E968D] md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[#F5F3EF]">
              © {CURRENT_YEAR} Биточек Медиа · @bitochekvko · Bitochek ADS DAO
            </p>
            <p className="mt-1 text-[11px] text-[#716A63]">
              {lang === 'ru'
                ? 'Информация носит ознакомительный характер и не является индивидуальной инвестиционной рекомендацией (DYOR / NFA). 18+.'
                : 'Informational purposes only. Not financial advice (DYOR / NFA). 18+.'}
            </p>
            <p className="mt-2 font-mono text-[11px] text-[#6E6760]">
              {lang === 'ru' ? 'Разработка сайта: ' : 'Site crafted by '}
              <a
                href="https://t.me/ArtemkaLipetsk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9E968D] underline decoration-[#C68642]/40 underline-offset-2 transition-colors hover:text-[#F5A623]"
              >
                @ArtemkaLipetsk
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <button type="button" onClick={() => onOpenLegal('privacy')} className="hover:text-[#F5F3EF]">
              {lang === 'ru' ? 'Политика конфиденциальности' : 'Privacy Policy'}
            </button>
            <button type="button" onClick={() => onOpenLegal('terms')} className="hover:text-[#F5F3EF]">
              {lang === 'ru' ? 'Условия использования' : 'Terms of Use'}
            </button>
            <button type="button" onClick={() => onOpenLegal('offer')} className="hover:text-[#F5F3EF]">
              {lang === 'ru' ? 'Оферта и возврат' : 'Ad Terms & Refunds'}
            </button>
            <button type="button" onClick={() => onOpenLegal('cookies')} className="hover:text-[#F5F3EF]">
              {lang === 'ru' ? 'Политика Cookie' : 'Cookie Policy'}
            </button>
            <button type="button" onClick={() => onOpenLegal('nfa')} className="hover:text-[#F5F3EF]">
              {lang === 'ru' ? 'Отказ от ответственности' : 'Disclaimer (NFA)'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
