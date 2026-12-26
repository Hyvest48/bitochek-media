import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { PARTNERS, type Lang } from '../data/content';

interface PartnersSectionProps {
  lang: Lang;
}

type CategoryFilter = 'all' | 'wallets' | 'exchanges' | 'prop';

export function PartnersSection({ lang }: PartnersSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const tabs: { id: CategoryFilter; label: { ru: string; en: string } }[] = [
    { id: 'all', label: { ru: 'Все', en: 'All' } },
    { id: 'wallets', label: { ru: 'Карты & Кошельки', en: 'Cards & Wallets' } },
    { id: 'exchanges', label: { ru: 'Биржи', en: 'Exchanges' } },
    { id: 'prop', label: { ru: 'Проп-трейдинг', en: 'Prop Trading' } },
  ];

  const items = filter === 'all' ? PARTNERS : PARTNERS.filter((p) => p.category === filter);

  return (
    <section id="partners" className="border-b border-[#F5E0C3]/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5A623]">
              {lang === 'ru' ? '05 / СЕРВИСЫ И БОНУСЫ' : '05 / TOOLS & PARTNER PERKS'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-[#F5F3EF] sm:text-4xl">
              {lang === 'ru' ? 'Биржи и сервисы комьюнити' : 'Exchanges & Community Perks'}
            </h2>
          </div>

          <div className="flex shrink-0 flex-wrap gap-1.5 sm:flex-nowrap" role="tablist" aria-label="Partner categories">
            {tabs.map((t) => {
              const active = t.id === filter;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(t.id)}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-[#F5A623] font-semibold text-[#090807]'
                      : 'border border-[#2B241E] bg-[#13110F] text-[#9E968D] hover:text-[#F5F3EF]'
                  }`}
                >
                  {t.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((partner) => {
            const isFeatured = partner.featured && filter === 'all';
            return (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between rounded-2xl p-5 transition-all ${
                  isFeatured
                    ? 'hot-border p-[2px] sm:col-span-2 lg:col-span-2'
                    : 'glass-card'
                }`}
              >
                <div
                  className={
                    isFeatured
                      ? 'hot-border-inner flex h-full flex-col justify-between rounded-[14px] p-5'
                      : 'flex h-full flex-col justify-between'
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#F5F3EF] transition-colors group-hover:text-[#F5A623] sm:text-lg">
                        {partner.name}
                      </h3>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                          isFeatured
                            ? 'border-[#F5A623]/40 bg-[#F5A623]/15 font-semibold text-[#F5A623]'
                            : 'border-[#2B241E] bg-[#181411] text-[#9E968D]'
                        }`}
                      >
                        {partner.badge}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9E968D]">
                      {partner.perk[lang]}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 font-mono text-xs font-semibold text-[#F5A623]">
                    <span>{lang === 'ru' ? 'Перейти по партнёрской ссылке' : 'Open Partner Link'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
