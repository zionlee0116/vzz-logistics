'use client';

import { useRef } from 'react';
import { photoCredits } from '../lib/photos';
import { t, type Language } from '../lib/i18n';

export default function CreditsDialog({ language }: { language: Language }) {
  const credits = useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" onClick={() => credits.current?.showModal()}>{t(language, 'photoCredits')}</button>
    <dialog ref={credits} className="credits-dialog" aria-labelledby="credits-title"><button type="button" className="dialog-close" aria-label={t(language, 'dialogClose')} onClick={() => credits.current?.close()}>×</button><h2 id="credits-title">{t(language, 'photoCredits')}</h2><p>{t(language, 'creditsIntro')}</p><ul>{photoCredits.map(photo => <li key={photo.title}><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.title}</a><span>{photo.author} · <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a></span></li>)}</ul><p className="dialog-note">{t(language, 'creditsNote')}</p></dialog>
  </>;
}
