'use client';

import { translate, useTranslation } from '@/components/Locale';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Aperture, CircleUserRound, Globe2, Menu, Palette, X } from 'lucide-react';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { copy, type Language } from '@/data/heritageData';
import { defaultTheme, studioThemes, themeCopy, type Theme } from '@/data/landmarks';
import { passportCopy, passportStops } from '@/data/passport';
import PassportClaim from './PassportClaim';
import { PassportProvider } from './PassportProgress';
import ThemeCards from './ThemeCards';

import { Locale, useLanguage } from '@/components/Locale';
export { useLanguage };
const languages = { en: 'EN', si: 'සිංහල', ta: 'தமிழ்' } as const;
const links = [['/', 'home'], ['/culture','culture'], ['/labs', 'labs'], ['/simulations','simulations'], ['/archive', 'archive'], ['/tools','tools']] as const;
const StudioTheme = createContext<{
  theme: Theme;
  select: (theme: Theme) => void;
  openPicker: () => void;
}>({ theme: defaultTheme.id, select: () => {}, openPicker: () => {} });
export const useStudioTheme = () => useContext(StudioTheme);

export function Brand() {
  const t = useTranslation();
  return <Link href="/" className="brand"><span className="brand-icon"><Aperture size={23} /></span><span>{t("CEYLON")}<span>{t("HERITAGE STUDIO")}</span></span></Link>;
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const t = <T,>(value: T) => translate(value, language);
  const pathname = usePathname();
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>(defaultTheme.id);
  const themeDialog = useRef<HTMLDialogElement>(null);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menu = menuPath === pathname;
  const passportStop = passportStops.find(stop => stop.href === pathname);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('heritage-language');
      if (saved === 'en' || saved === 'si' || saved === 'ta') setLanguage(saved);
      const savedThemeId = localStorage.getItem('heritage-theme');
      const savedTheme = studioThemes.find(item => item.id === savedThemeId);
      if (savedTheme) setTheme(savedTheme.id);
    } catch { /* Visiting with storage disabled is supported. */ }
  }, []);

  useEffect(() => { document.documentElement.lang = language; }, [language]);
  useEffect(() => {
    if (language !== 'si') return;
    let original = document.title;
    let localized = '';
    function updateTitle() {
      if (document.title === localized) return;
      original = document.title;
      localized = original.split(' | ').map(part => translate(part, 'si')).join(' | ');
      if (localized !== original) document.title = localized;
    }
    updateTitle();
    const observer = new MutationObserver(updateTitle);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => {
      observer.disconnect();
      if (document.title === localized) document.title = original;
    };
  }, [language]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  function selectLanguage(next: Language) {
    setLanguage(next);
    try { localStorage.setItem('heritage-language', next); } catch { /* The current page can still change language. */ }
  }

  function selectTheme(next: Theme) {
    setTheme(next);
    try { localStorage.setItem('heritage-theme', next); } catch { /* The current visit still uses the selected theme. */ }
  }

  function openThemePicker() {
    themeDialog.current?.showModal();
  }

  return <Locale.Provider value={language}><StudioTheme.Provider value={{ theme, select: selectTheme, openPicker: openThemePicker }}><MotionConfig reducedMotion="user">
    <a className="skip" href="#main">{t("Skip to content")}</a>
    <header className="navbar"><div className="wrap nav-inner">
      <Brand />
      <nav id="site-navigation" className={menu ? 'nav-links open' : 'nav-links'} aria-label={t("Main navigation")}>
        {links.map(([href, label]) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return <Link key={href} href={href} className={active ? 'current' : ''} aria-current={active ? 'page' : undefined} onClick={() => setMenuPath(null)}>{copy[label][language]}</Link>;
        })}
        <Link href="/passport" className={pathname === '/passport' ? 'current' : ''} aria-current={pathname === '/passport' ? 'page' : undefined} onClick={() => setMenuPath(null)}>
          {passportCopy.nav[language]}
        </Link>
        <Link href="/account" className={pathname === "/account" ? "nav-account-mobile current" : "nav-account-mobile"} aria-current={pathname === "/account" ? "page" : undefined} onClick={() => setMenuPath(null)}>{t("Account")}</Link>
      </nav>
      <div className="nav-controls">
        <Link href="/account" className="nav-theme nav-account" title={t("Account")} aria-label={t("Account")} aria-current={pathname === "/account" ? "page" : undefined}>
          <CircleUserRound size={18} aria-hidden="true" />
          <span>{t("Account")}</span>
        </Link>
        <button
          type="button"
          className="nav-theme"
          aria-haspopup="dialog"
          aria-controls="theme-picker"
          aria-label={themeCopy.label[language]}
          onClick={openThemePicker}
        >
          <Palette size={17} aria-hidden="true" />
          <span>{themeCopy.label[language]}</span>
        </button>
        <div className="languages" aria-label={t("Language")} role="group"><Globe2 size={14} aria-hidden="true" />{Object.entries(languages).map(([key, label]) => <button key={key} lang={language === 'si' ? 'si' : key} aria-pressed={key === language} onClick={() => selectLanguage(key as Language)}>{t(label)}</button>)}</div>
        <button className="menu-button" aria-label={t(menu ? 'Close menu' : 'Open menu')} aria-expanded={menu} aria-controls="site-navigation" onClick={() => setMenuPath(menu ? null : pathname)}>{menu ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </div></header>
    <PassportProvider>
      <main id="main">
        {children}
        {passportStop && <PassportClaim stop={passportStop} language={language} />}
      </main>
    </PassportProvider>
    <footer className="footer"><div className="wrap footer-inner"><Brand /><p>{copy.tagline[language]}</p><Link href="/about">{copy.about[language]}</Link></div></footer>
    <dialog
      id="theme-picker"
      className="theme-dialog"
      ref={themeDialog}
      aria-labelledby="theme-picker-title"
      aria-describedby="theme-picker-description"
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="theme-dialog-panel">
        <div className="theme-dialog-heading">
          <div>
            <h2 id="theme-picker-title">{themeCopy.title[language]}</h2>
            <p id="theme-picker-description">{themeCopy.description[language]}</p>
          </div>
          <button type="button" className="theme-dialog-close" aria-label={themeCopy.close[language]} onClick={() => themeDialog.current?.close()}>
            <X size={21} aria-hidden="true" />
          </button>
        </div>
        <ThemeCards
          items={studioThemes}
          language={language}
          selected={theme}
          onSelect={next => {
            selectTheme(next);
            themeDialog.current?.close();
          }}
        />
      </div>
    </dialog>
  </MotionConfig></StudioTheme.Provider></Locale.Provider>;
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ y: 16 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .55, ease: 'easeOut' }}>{children}</motion.div>;
}
