import { Cookie, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Lang } from '../data/content';

export type LegalTab = 'privacy' | 'terms' | 'offer' | 'cookies' | 'nfa';

interface LegalModalProps {
  activeTab: LegalTab | null;
  onClose: () => void;
  lang: Lang;
}

const LEGAL_CONTENT: Record<
  LegalTab,
  { title: { ru: string; en: string }; paragraphs: { ru: string[]; en: string[] } }
> = {
  privacy: {
    title: { ru: 'Политика конфиденциальности и ПДн', en: 'Privacy Policy' },
    paragraphs: {
      ru: [
        'Данный сайт является информационным портфолио и медиакитом проекта «Биточек в кошелёчек» (@keshaaa46). Мы не собираем, не храним и не передаём третьим лицам ваши персональные данные на серверах сайта.',
        'Конструктор рекламного брифа работает исключительно локально в вашем браузере: текст формируется на вашей стороне и передаётся в Telegram только после вашего добровольного нажатия на кнопку перехода к @manaxer2.',
        'Вы вправе в любой момент запросить удаление переписки или уточнение условий обработки данных, написав официальному контакту @keshaaa46 в Telegram.',
      ],
      en: [
        'This website is an informational portfolio and media kit for Kesha (@keshaaa46). We do not collect, store, or sell personal data on site servers.',
        'The Ad Campaign Builder runs 100% locally in your browser; your message is only sent to Telegram when you explicitly choose to message @manaxer2.',
        'You may request deletion of any prior correspondence at any time by contacting @keshaaa46 on Telegram.',
      ],
    },
  },
  terms: {
    title: { ru: 'Условия использования', en: 'Terms of Use' },
    paragraphs: {
      ru: [
        'Сайт предназначен для совершеннолетних пользователей (18+). Используя материалы и ссылки на внешние площадки (Telegram, X, криптобиржи), вы соглашаетесь с тем, что внешние сервисы регулируются собственными правилами.',
        'Все тексты, дизайн-элементы и фирменная графика сайта принадлежат проекту «Биточек Медиа». Используемые шрифты (Unbounded, Golos Text, JetBrains Mono) распространяются по открытой лицензии SIL OFL.',
      ],
      en: [
        'This site is intended for adults (18+). External links (Telegram, X, exchanges) are governed by their respective terms.',
        'All original copy, layout, and custom artwork belong to Bitochek Media. Typography (Unbounded, Golos Text, JetBrains Mono) is licensed under SIL Open Font License.',
      ],
    },
  },
  offer: {
    title: { ru: 'Условия размещения рекламы и политика возврата', en: 'Ad Placement Terms & Refund Policy' },
    paragraphs: {
      ru: [
        'Публикация рекламных и нативных материалов согласовывается индивидуально через официального менеджера @manaxer2. Стоимость, формат (1/24, 2/48, закреп, пакет), дата выхода и отсутствие скрытых доплат фиксируются в переписке до оплаты.',
        'Администрация оставляет за собой право отказать в размещении проектов с признаками мошенничества или нарушения законодательства без объяснения причин.',
        'Политика возврата: если оплаченная публикация отменена по инициативе площадки до выхода поста, производится 100% возврат средств тем же способом оплаты. При переносе слота по запросу рекламодателя не позднее чем за 12 часов до выхода — дата переносится без штрафов.',
      ],
      en: [
        'All ad placements and sponsorships are agreed directly with official manager @manaxer2. Rate, format, schedule, and deliverables are locked transparently prior to payment with zero hidden fees.',
        'We reserve the right to decline projects showing scam or malicious signals.',
        'Refund Policy: 100% refund if a scheduled placement is cancelled by the channel prior to publishing. Rescheduling is free with at least 12 hours notice.',
      ],
    },
  },
  cookies: {
    title: { ru: 'Политика использования Cookie', en: 'Cookie Policy' },
    paragraphs: {
      ru: [
        'Мы не подключаем навязчивые рекламные трекеры и сторонние маркетинговые SDK.',
        'Локальное хранилище браузера (localStorage) используется только для сохранения вашего выбора языка (RU/EN) и фиксации ответа в баннере Cookie.',
      ],
      en: [
        'We do not load invasive ad-tracking SDKs or cross-site trackers.',
        'Browser localStorage is strictly used to remember your language preference (RU/EN) and Cookie banner choice.',
      ],
    },
  },
  nfa: {
    title: { ru: 'Отказ от ответственности (DYOR / NFA)', en: 'Financial Disclaimer (DYOR / NFA)' },
    paragraphs: {
      ru: [
        'Криптовалюты, фьючерсы и проп-трейдинг связаны с высоким уровнем риска и могут привести к полной потере капитала.',
        'Никакие материалы на данном сайте, в Telegram-каналах (@bitochekvko, @notcoin_russia_ruchanal, @workincrypton, @ludikkeshaaa) или в Bitochek ADS DAO не являются индивидуальной инвестиционной рекомендацией. Всегда проводите собственное исследование (DYOR).',
      ],
      en: [
        'Cryptocurrencies, leveraged trading, and prop-trading challenges carry substantial risk of capital loss.',
        'Nothing published on this site, in Telegram channels (@bitochekvko, @notcoin_russia_ruchanal, @workincrypton, @ludikkeshaaa), or in Bitochek ADS DAO constitutes financial or investment advice. Always DYOR.',
      ],
    },
  },
};

export function LegalModal({ activeTab, onClose, lang }: LegalModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, onClose]);

  if (!activeTab) return null;
  const doc = LEGAL_CONTENT[activeTab];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#242429] bg-[#111114] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="legal-modal-title" className="font-display text-lg font-bold text-[#F5F5F7]">
            {doc.title[lang]}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#242429] bg-[#18181C] p-1.5 text-[#9A9AA6] hover:text-[#F5F5F7]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#9A9AA6]">
          {doc.paragraphs[lang].map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#F5A623] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#FBBF24]"
          >
            {lang === 'ru' ? 'Понятно' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}

interface CookieBannerProps {
  lang: Lang;
  onOpenCookiePolicy: () => void;
}

export function CookieBanner({ lang, onOpenCookiePolicy }: CookieBannerProps) {
  const [visible, setVisible] = useState(() => {
    try {
      return !localStorage.getItem('kesha_cookie_choice');
    } catch {
      return true;
    }
  });

  if (!visible) return null;

  const choose = (val: 'all' | 'necessary') => {
    try {
      localStorage.setItem('kesha_cookie_choice', val);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  return (
    <aside
      aria-label="Cookie notice"
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl rounded-2xl border border-[#242429] bg-[#111114]/95 p-4 shadow-2xl backdrop-blur-md sm:flex sm:items-center sm:justify-between sm:gap-4"
    >
      <div className="flex items-start gap-3">
        <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" />
        <p className="text-xs leading-relaxed text-[#9A9AA6]">
          {lang === 'ru' ? (
            <>
              Мы используем только технические cookie/localStorage для языка и стабильной работы сайта. Без рекламных трекеров.{' '}
              <button
                type="button"
                onClick={onOpenCookiePolicy}
                className="text-[#F5F5F7] underline decoration-[#F5A623]/60 hover:text-[#F5A623]"
              >
                Подробнее
              </button>
            </>
          ) : (
            <>
              We only use essential storage for language preferences. Zero invasive ad trackers.{' '}
              <button
                type="button"
                onClick={onOpenCookiePolicy}
                className="text-[#F5F5F7] underline decoration-[#F5A623]/60 hover:text-[#F5A623]"
              >
                Learn more
              </button>
            </>
          )}
        </p>
      </div>
      <div className="mt-3 flex shrink-0 items-center gap-2 sm:mt-0">
        <button
          type="button"
          onClick={() => choose('necessary')}
          className="rounded-lg border border-[#242429] bg-[#18181C] px-3 py-1.5 text-xs font-medium text-[#9A9AA6] hover:text-[#F5F5F7]"
        >
          {lang === 'ru' ? 'Только нужные' : 'Essential Only'}
        </button>
        <button
          type="button"
          onClick={() => choose('all')}
          className="rounded-lg bg-[#F5A623] px-3 py-1.5 text-xs font-semibold text-[#09090B] hover:bg-[#FBBF24]"
        >
          {lang === 'ru' ? 'Принять' : 'Accept'}
        </button>
      </div>
    </aside>
  );
}
