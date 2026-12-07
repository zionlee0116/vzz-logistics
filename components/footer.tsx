import Brand from './brand';
import CreditsDialog from './credits-dialog';
import Icon from './icon';
import { contact, mailtoHref, whatsappDisplay, whatsappHref } from '../lib/contact';
import { navLinks, t, type Language } from '../lib/i18n';

export default function Footer({ language }: { language: Language }) {
  const whatsapp = whatsappHref(t(language, 'whatsappPrefill'));
  return <footer id="contact">
    <div className="container footer-main"><div className="footer-identity"><Brand footer homeLabel={t(language, 'brandHome')} /><p>{t(language, 'footerTagline')}</p><span className="footer-location"><Icon name="pin" />{t(language, 'cameroon')}</span></div>
      <div className="footer-reach"><p className="footer-label">{t(language, 'footerTalk')}</p><a className="footer-email" href={mailtoHref()}>{contact.email}</a>{whatsapp ? <a className="footer-phone" href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="chat" />{whatsappDisplay()}</a> : <p className="footer-phone-soon">{t(language, 'whatsappComingSoon')}</p>}<p>{t(language, 'discuss')}</p></div>
      <div className="footer-links"><p className="footer-label">VZZ LOGISTICS</p>{navLinks.filter(([id]) => id !== 'contact' && id !== 'home').map(([id, label]) => <a href={`#${id}`} key={id}>{t(language, label)}</a>)}</div>
    </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} VZZ Logistics. {t(language, 'rights')}</span><div><CreditsDialog language={language} /><a href="#home">{t(language, 'backToTop')}</a></div></div>
  </footer>;
}
