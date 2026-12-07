import Footer from './footer';
import Header from './header';
import Icon, { type IconName } from './icon';
import MaterialGrid from './material-grid';
import Photo from './photo';
import QuoteForm from './quote-form';
import StickyCta from './sticky-cta';
import Toast from './toast';
import { ButtonContent, RichText, SecondaryContact } from './ui';
import { t, type Language, type TranslationKey } from '../lib/i18n';

export default function Site({ language }: { language: Language }) {
  return <>
    <a className="skip-link" href="#main">{t(language, 'skip')}</a>
    <Header language={language} />
    <main id="main">
      <section id="home" className="hero"><div className="hero-image"><Photo src="/images/howo-classic-reference.jpg" alt={t(language, 'heroAlt')} fill preload fetchPriority="high" sizes="(max-width: 600px) 100vw, 65vw" /></div><div className="hero-shade" /><div className="container hero-content"><p className="eyebrow light">{t(language, 'heroEyebrow')}</p><h1><RichText>{t(language, 'heroTitle')}</RichText></h1><p className="hero-description"><RichText>{t(language, 'heroDescription')}</RichText></p><div className="hero-buttons"><a className="button gold" href="#request"><ButtonContent icon="truck">{t(language, 'request')}</ButtonContent></a><SecondaryContact language={language} /></div><div className="hero-note"><span className="mini-check">✓</span><span>{t(language, 'heroNote')}</span></div></div><div className="hero-edge" aria-hidden="true" /></section>
      <div className="trust-bar"><div className="container trust-inner">{(['truck', 'pin', 'chat'] as const).map((icon, index) => <span key={icon}><Icon name={icon} /><span>{t(language, `trust${index + 1}` as TranslationKey)}</span></span>)}</div></div>
      <section id="services" className="section services container"><div className="section-heading"><div><p className="eyebrow">{t(language, 'ourServices')}</p><h2>{t(language, 'materialsTitle')}</h2></div><p><RichText>{t(language, 'materialsIntro')}</RichText></p></div><MaterialGrid language={language} /><p className="materials-help">{t(language, 'materialHint')}</p></section>
      <section id="fleet" className="fleet-section"><div className="container fleet-inner"><div className="fleet-copy"><p className="eyebrow">{t(language, 'ourFleet')}</p><h2><RichText>{t(language, 'fleetTitle')}</RichText></h2><p>{t(language, 'fleetDescription')}</p><a className="text-link" href="#request">{t(language, 'checkAvailability')}</a></div><div className="fleet-visual"><div className="fleet-photo"><Photo src="/images/white-howo-hero.jpg" alt={t(language, 'fleetAlt')} fill sizes="(max-width: 600px) 100vw, 55vw" /></div><div className="fleet-caption"><span>SINOTRUK HOWO</span><span>{t(language, 'dumpTrucks')}</span></div></div></div></section>
      <section className="section process container"><div className="process-heading"><p className="eyebrow">{t(language, 'howItWorks')}</p><h2><RichText>{t(language, 'processTitle')}</RichText></h2><p>{t(language, 'processIntro')}</p></div><div className="steps">{(['phone', 'document', 'truck'] as const).map((icon: IconName, index) => <article key={icon}><span className="step-icon"><Icon name={icon} /></span><h3>{t(language, `step${index + 1}Title` as TranslationKey)}</h3><p>{t(language, `step${index + 1}` as TranslationKey)}</p></article>)}</div></section>
      <section id="request" className="request-section container"><div className="request-card"><div className="request-intro"><p className="eyebrow light">{t(language, 'letsGetMoving')}</p><h2>{t(language, 'request')}</h2><p>{t(language, 'requestIntro')}</p>{([1, 2, 3] as const).map(index => <div key={index} className="request-detail"><Icon name="check" /><span>{t(language, `requestBenefit${index}` as TranslationKey)}</span></div>)}<div className="request-bottom"><Icon name="truck" /><span>{t(language, 'requestBottom')}</span></div></div><QuoteForm language={language} /></div></section>
    </main>
    <Footer language={language} />
    <StickyCta language={language} />
    <Toast />
  </>;
}
