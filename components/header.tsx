'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Brand from './brand';
import { SecondaryContact } from './ui';
import { homePath, navLinks, persistLanguage, t, type Language } from '../lib/i18n';

export default function Header({ language }: { language: Language }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    persistLanguage(language);
    document.documentElement.lang = language;
    document.title = language === 'fr' ? 'VZZ Logistics | Camions bennes au Cameroun' : 'VZZ Logistics | Dump Truck Services in Cameroon';
  }, [language]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-20% 0px -65% 0px' });
    navLinks.forEach(([id]) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    }
    function onOutside(event: PointerEvent) { if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false); }
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    return () => { observer.disconnect(); document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onOutside); };
  }, [menuOpen]);
  useEffect(() => {
    if (menuOpen) header.current?.querySelector<HTMLAnchorElement>('#navigation a')?.focus();
  }, [menuOpen]);
  function closeMenu() { setMenuOpen(false); }
  return <header className="header" ref={header} onBlur={event => { if (event.relatedTarget instanceof Node && !header.current?.contains(event.relatedTarget)) setMenuOpen(false); }}><div className="container header-inner">
    <Brand homeLabel={t(language, 'brandHome')} onClick={closeMenu} />
    <nav id="navigation" className={menuOpen ? 'open' : ''} aria-label={t(language, 'mainNav')}>
      {navLinks.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={closeMenu}>{t(language, label)}</a>)}
    </nav>
    <div className="header-actions">
      <SecondaryContact language={language} className="header-request" onClick={closeMenu} />
      <div className="language" aria-label={t(language, 'languageLabel')}>
        {(['en', 'fr'] as const).map(locale => <Link key={locale} href={homePath(locale)} hrefLang={locale} className={language === locale ? 'selected' : ''} aria-current={language === locale ? 'true' : undefined} onClick={() => persistLanguage(locale)}>{locale.toUpperCase()}</Link>)}
      </div>
      <button type="button" className="menu-toggle" ref={toggle} aria-label={t(language, menuOpen ? 'menuClose' : 'menuOpen')} aria-controls="navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}><span /><span /><span /></button>
    </div>
  </div></header>;
}
