'use client';

import { useEffect, useState } from 'react';
import { ButtonContent } from './ui';
import { whatsappHref } from '../lib/contact';
import { t, type Language } from '../lib/i18n';

export default function StickyCta({ language }: { language: Language }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('.hero-buttons');
    const submit = document.querySelector('#quote-form .form-buttons');
    if (!hero || !submit) return;
    const update = () => {
      const narrow = matchMedia('(max-width: 600px)').matches;
      const heroBox = hero.getBoundingClientRect();
      const submitBox = submit.getBoundingClientRect();
      const heroVisible = heroBox.bottom > 0 && heroBox.top < innerHeight;
      const submitVisible = submitBox.bottom > 0 && submitBox.top < innerHeight;
      setVisible(narrow && !heroVisible && !submitVisible);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, []);
  const whatsapp = whatsappHref(t(language, 'whatsappPrefill'));
  if (!visible) return null;
  if (whatsapp) {
    return <div className="sticky-cta"><a className="button whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><ButtonContent icon="chat">{t(language, 'whatsapp')}</ButtonContent></a></div>;
  }
  return <div className="sticky-cta"><a className="button gold" href="#request"><ButtonContent icon="truck">{t(language, 'request')}</ButtonContent></a></div>;
}
