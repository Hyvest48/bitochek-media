import { Check, Copy, ExternalLink, Send, ShieldAlert, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AD_FORMATS, AD_PLACEMENTS, CONTACTS, type Lang } from '../data/content';

interface MediaKitSectionProps {
  lang: Lang;
  onOpenLegal: (tab: 'privacy' | 'offer') => void;
}

export function MediaKitSection({ lang, onOpenLegal }: MediaKitSectionProps) {
  const [placement, setPlacement] = useState(AD_PLACEMENTS[0].id);
  const [format, setFormat] = useState(AD_FORMATS[0].id);
  const [projectName, setProjectName] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(true);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const selectedPlacement = AD_PLACEMENTS.find((p) => p.id === placement) ?? AD_PLACEMENTS[0];
  const selectedFormat = AD_FORMATS.find((f) => f.id === format) ?? AD_FORMATS[0];

  const sanitize = (v: string) => v.replace(/[<>]/g, '').trim().slice(0, 220);

  const buildBriefText = () => {
    const proj = sanitize(projectName) || (lang === 'ru' ? 'Не указан' : 'Not specified');
    const extra = sanitize(notes);

    if (lang === 'ru') {
      return [
        'Привет! Запрос в Биточек Медиа по рекламе:',
        `• Направление: ${selectedPlacement.label.ru}`,
        `• Формат: ${selectedFormat.name.ru} (${selectedFormat.duration.ru})`,
        `• Проект / ссылка: ${proj}`,
        extra ? `• Комментарий: ${extra}` : '',
        'Подскажите актуальные условия и ближайшие слоты.',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'Hi! Ad inquiry for Bitochek Media:',
      `• Placement: ${selectedPlacement.label.en}`,
      `• Format: ${selectedFormat.name.en} (${selectedFormat.duration.en})`,
      `• Project / Link: ${proj}`,
      extra ? `• Notes: ${extra}` : '',
      'Please share current rates and available dates.',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const telegramHref = `${CONTACTS.adManager.url}?text=${encodeURIComponent(buildBriefText())}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section id="mediakit" className="border-b border-[#F5E0C3]/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5A623]">
              {lang === 'ru' ? '04 / ЗАКУП РЕКЛАМЫ И МЕДИАКИТ' : '04 / AD BUYING & MEDIA KIT'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-[#F5F3EF] sm:text-4xl">
              {lang === 'ru' ? 'Закуп рекламы под ваш проект' : 'Turnkey Crypto Ad Buying'}
            </h2>
          </div>
          <a
            href={CONTACTS.mainChannel.tgstat}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#242429] bg-[#111114] px-3.5 py-2 font-mono text-xs text-[#F5F5F7] transition-colors hover:border-[#F5A623]/60 sm:self-auto"
          >
            <span>{lang === 'ru' ? 'Проверить в TGStat' : 'Verify on TGStat'}</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#F5A623]" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Audience & transparent rules */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#242429] bg-[#111114] p-6">
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                {lang === 'ru' ? 'Портрет аудитории' : 'Audience Snapshot'}
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-[#242429]/80 pb-2.5">
                  <dt className="text-[#9A9AA6]">{lang === 'ru' ? 'Ядро интересов' : 'Core Focus'}</dt>
                  <dd className="font-mono text-xs text-[#F5F5F7]">BTC · DeFi · Prop · AI · Drops</dd>
                </div>
                <div className="flex items-center justify-between border-b border-[#242429]/80 pb-2.5">
                  <dt className="text-[#9A9AA6]">{lang === 'ru' ? 'География' : 'Geography'}</dt>
                  <dd className="font-mono text-xs text-[#F5F5F7]">
                    {lang === 'ru' ? 'СНГ + Европа / Global' : 'CIS + EU / Global'}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-[#242429]/80 pb-2.5">
                  <dt className="text-[#9A9AA6]">{lang === 'ru' ? 'Оплата' : 'Payment'}</dt>
                  <dd className="font-mono text-xs text-[#F5A623]">USDT (TRC20/TON) · TON</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9A9AA6]">{lang === 'ru' ? 'Менеджер по рекламе' : 'Ad Manager'}</dt>
                  <dd>
                    <a
                      href={CONTACTS.adManager.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-semibold text-[#F5A623] hover:underline"
                    >
                      @manaxer2
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[#242429] bg-[#111114] p-6">
              <div className="flex items-center gap-2 text-[#F5A623]">
                <ShieldAlert className="h-4 w-4" />
                <h3 className="font-display text-sm font-semibold text-[#F5F5F7]">
                  {lang === 'ru' ? 'Редакционная политика и прозрачность' : 'Editorial Standards'}
                </h3>
              </div>
              <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#9A9AA6]">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5A623]" />
                  <span>
                    {lang === 'ru'
                      ? 'Никаких скрытых комиссий: условия, сроки удаления и формат фиксируются до оплаты.'
                      : 'Zero hidden fees: deliverables, duration, and terms are locked upfront.'}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5A623]" />
                  <span>
                    {lang === 'ru'
                      ? 'Жёсткий фильтр: не рекламируем откровенный скам, рагпулы и фишинговые контракты.'
                      : 'Strict vetting: zero scams, rug pulls, or malicious contracts — protecting audience trust.'}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5A623]" />
                  <span>
                    {lang === 'ru'
                      ? 'Честные охваты без накрутки и фейковых кейсов. Работаем с биржами, проп-сервисами, Web3 и AI.'
                      : 'Real organic reach with zero fake testimonials. Ideal for CEXs, prop firms, Web3 & AI apps.'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Interactive Campaign Configurator */}
          <div className="rounded-2xl border border-[#F5A623]/30 bg-[#111114] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#F5F5F7]">
                  {lang === 'ru' ? 'Конструктор рекламного брифа' : 'Ad Campaign Builder'}
                </h3>
                <p className="mt-1 text-xs text-[#9A9AA6]">
                  {lang === 'ru'
                    ? 'Соберите запрос за 15 секунд — он сразу откроется в Telegram у @manaxer2'
                    : 'Build your brief in 15 seconds — opens pre-filled in Telegram with @manaxer2'}
                </p>
              </div>
              <span className="hidden items-center gap-1 rounded-full bg-[#F5A623]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#F5A623] sm:inline-flex">
                <Sparkles className="h-3 w-3" />
                @manaxer2
              </span>
            </div>

            {/* Step 1: Placement */}
            <div className="mt-6">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9A9AA6]">
                {lang === 'ru' ? '1. Выберите площадку' : '1. Select Placement'}
              </label>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {AD_PLACEMENTS.map((p) => {
                  const active = p.id === placement;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPlacement(p.id)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                        active
                          ? 'border-[#F5A623] bg-[#F5A623]/12 text-[#F5F5F7]'
                          : 'border-[#242429] bg-[#18181C]/60 text-[#9A9AA6] hover:border-[#3A3A44] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {p.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Format */}
            <div className="mt-6">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9A9AA6]">
                {lang === 'ru' ? '2. Формат размещения' : '2. Placement Format'}
              </label>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {AD_FORMATS.map((f) => {
                  const active = f.id === format;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFormat(f.id)}
                      className={`flex flex-col rounded-xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#F5A623] bg-[#F5A623]/10'
                          : 'border-[#242429] bg-[#18181C]/50 hover:border-[#3A3A44]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#F5F5F7]">{f.name[lang]}</span>
                        {f.tag && (
                          <span className="rounded bg-[#F5A623]/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#F5A623]">
                            {f.tag[lang]}
                          </span>
                        )}
                      </div>
                      <span className="mt-0.5 font-mono text-[11px] text-[#F5A623]/90">
                        {f.duration[lang]}
                      </span>
                      <span className="mt-1.5 text-xs leading-snug text-[#9A9AA6]">
                        {f.desc[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Minimal optional details (no extra personal data collected) */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="project-input"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#9A9AA6]"
                >
                  {lang === 'ru' ? '3. Проект / Ссылка' : '3. Project / URL'}
                </label>
                <input
                  id="project-input"
                  type="text"
                  maxLength={120}
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder={lang === 'ru' ? 'Например: Exchange / Web3 App' : 'e.g. Exchange / Web3 App'}
                  className="mt-1.5 w-full rounded-xl border border-[#242429] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#5B5B66] focus:border-[#F5A623] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="notes-input"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#9A9AA6]"
                >
                  {lang === 'ru' ? 'Желаемые даты / бюджет' : 'Target Dates / Notes'}
                </label>
                <input
                  id="notes-input"
                  type="text"
                  maxLength={160}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={lang === 'ru' ? 'Например: январь, 2 поста' : 'e.g. Jan launch, 2 posts'}
                  className="mt-1.5 w-full rounded-xl border border-[#242429] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#5B5B66] focus:border-[#F5A623] focus:outline-none"
                />
              </div>
            </div>

            {/* Legal consent checkbox (from compliance checklist) */}
            <div className="mt-5 flex items-start gap-2.5">
              <input
                id="brief-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#3A3A44] bg-[#09090B] accent-[#F5A623]"
              />
              <label htmlFor="brief-consent" className="text-xs leading-relaxed text-[#9A9AA6]">
                {lang === 'ru' ? (
                  <>
                    Сайт не хранит введённые данные — сообщение формируется локально для отправки в Telegram. Ознакомлен с{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('offer')}
                      className="text-[#F5F5F7] underline decoration-[#F5A623]/60 hover:text-[#F5A623]"
                    >
                      условиями размещения
                    </button>{' '}
                    и{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('privacy')}
                      className="text-[#F5F5F7] underline decoration-[#F5A623]/60 hover:text-[#F5A623]"
                    >
                      политикой конфиденциальности
                    </button>
                    .
                  </>
                ) : (
                  <>
                    Zero data is stored on this site — your brief is generated locally for Telegram. I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('offer')}
                      className="text-[#F5F5F7] underline decoration-[#F5A623]/60 hover:text-[#F5A623]"
                    >
                      Placement Terms
                    </button>{' '}
                    and{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('privacy')}
                      className="text-[#F5F5F7] underline decoration-[#F5A623]/60 hover:text-[#F5A623]"
                    >
                      Privacy Policy
                    </button>
                    .
                  </>
                )}
              </label>
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={consent ? telegramHref : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!consent}
                onClick={(e) => {
                  if (!consent) e.preventDefault();
                }}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all sm:flex-none ${
                  consent
                    ? 'bg-[#F5A623] text-[#09090B] hover:bg-[#FBBF24]'
                    : 'cursor-not-allowed bg-[#242429] text-[#6B6B76]'
                }`}
              >
                <Send className="h-4 w-4" />
                <span>
                  {lang === 'ru' ? 'Отправить @manaxer2 в Telegram' : 'Send to @manaxer2 on Telegram'}
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#242429] bg-[#18181C] px-4 py-3 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#3E3E48]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#22C55E]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {copied
                    ? lang === 'ru'
                      ? 'Бриф скопирован'
                      : 'Brief copied'
                    : lang === 'ru'
                      ? 'Копировать текст'
                      : 'Copy Brief'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
