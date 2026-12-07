import { Fragment, type ReactNode } from 'react';
import Icon, { type IconName } from './icon';
import { mailtoHref, whatsappHref } from '../lib/contact';
import { t, type Language } from '../lib/i18n';

export function RichText({ children }: { children: string }) {
  return children.split(/(<br>|<em>.*?<\/em>)/g).map((part, index) => <Fragment key={index}>{part === '<br>' ? <><br />{' '}</> : part.startsWith('<em>') ? <em>{part.slice(4, -5)}</em> : part}</Fragment>);
}

export function ButtonContent({ icon, children }: { icon: IconName; children: ReactNode }) {
  return <><Icon name={icon} /><span>{children}</span></>;
}

export function SecondaryContact({ language, className, onClick }: { language: Language; className?: string; onClick?: () => void }) {
  const whatsapp = whatsappHref(t(language, 'whatsappPrefill'));
  const extra = className ? ` ${className}` : '';
  if (whatsapp) {
    return <a className={`button whatsapp${extra}`} href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={onClick}><ButtonContent icon="chat">{t(language, 'whatsapp')}</ButtonContent></a>;
  }
  return <a className={`button secondary${extra}`} href={mailtoHref()} onClick={onClick}><ButtonContent icon="mail">{t(language, 'emailUs')}</ButtonContent></a>;
}
