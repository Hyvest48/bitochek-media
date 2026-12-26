import { ArrowUpRight, Menu, Sparkles, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { CONTACTS, type Lang } from '../data/content';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  lite: boolean;
  onToggleLite: () => void;
}

export function Navbar({ lang, onToggleLang, lite, onToggleLite }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: '#channels', label: lang === 'ru' ? 'Каналы' : 'Channels' },
    { href: '#dao', label: 'ADS DAO' },
    { href: '#socials', label: lang === 'ru' ? 'Соцсети' : 'Socials' },
    { href: '#mediakit', label: lang === 'ru' ? 'Закуп рекламы' : 'Ad Buying' },
    { href: '#partners', label: lang === 'ru' ? 'Сервисы' : 'Tools' },
    { href: '#contacts', label: lang === 'ru' ? 'Контакты' : 'Contacts' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#F5E0C3]/[0.09] bg-[#090807]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#"
          className="group flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F5F3EF]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C68642]/50 bg-[#18130E] font-mono text-xs font-bold text-[#F5A623] transition-colors group-hover:border-[#F5A623]">
            ₿
          </span>
          <span className="font-display text-xs font-bold tracking-tight sm:text-sm">
            {lang === 'ru' ? 'БИТОЧЕК МЕДИА' : 'BITOCHEK MEDIA'}
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#9E968D] transition-colors hover:bg-[#F5E0C3]/[0.06] hover:text-[#F5F3EF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Lite mode toggle inspired by leanhustle.net */}
          <button
            type="button"
            onClick={onToggleLite}
            aria-pressed={lite}
            title={lang === 'ru' ? 'Облегчённый режим без эффектов' : 'Lite mode without blur/animations'}
            className={`hidden items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors sm:inline-flex ${
              lite
                ? 'border-[#F5A623]/60 bg-[#F5A623]/15 text-[#F5A623]'
                : 'border-[#2B241E] bg-[#13110F] text-[#9E968D] hover:text-[#F5F3EF]'
            }`}
          >
            <Zap className="h-3 w-3" />
            <span>Lite</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="rounded-lg border border-[#2B241E] bg-[#13110F] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#9E968D] transition-colors hover:border-[#C68642]/50 hover:text-[#F5F3EF]"
            aria-label="Toggle language"
          >
            {lang === 'ru' ? 'EN' : 'RU'}
          </button>

          <a
            href={CONTACTS.adManager.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg bg-[#F5A623] px-3.5 py-1.5 text-xs font-semibold text-[#090807] transition-all hover:bg-[#FBBF24] sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{lang === 'ru' ? 'Реклама' : 'Ads'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2B241E] bg-[#13110F] text-[#F5F3EF] lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#2B241E] bg-[#090807] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#9E968D] transition-colors hover:text-[#F5F3EF]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleLite}
                className="inline-flex items-center gap-1 rounded-lg border border-[#2B241E] bg-[#13110F] px-3 py-2 font-mono text-xs text-[#9E968D]"
              >
                <Zap className="h-3.5 w-3.5" />
                <span>Lite: {lite ? 'ON' : 'OFF'}</span>
              </button>
              <a
                href={CONTACTS.adManager.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#F5A623] px-4 py-2 text-xs font-semibold text-[#090807]"
              >
                <span>{lang === 'ru' ? 'Закуп рекламы · @manaxer2' : 'Ads · @manaxer2'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
