'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Icon from './icon';
import { ButtonContent, SecondaryContact } from './ui';
import { MATERIAL_EVENT } from './events';
import { mailtoHref } from '../lib/contact';
import { materials } from '../lib/photos';
import { t, type Language, type TranslationKey } from '../lib/i18n';

type FieldErrors = Record<string, string>;

function localDate() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <span id={id} className="field-error">{message}</span>;
}

function Field({ language, name, label, placeholder, required = true, autoComplete, error, onChange }: { language: Language; name: string; label: TranslationKey; placeholder: TranslationKey; required?: boolean; autoComplete?: string; error?: string; onChange: (name: string) => void }) {
  const errorId = `quote-${name}-error`;
  return <label htmlFor={`quote-${name}`} className={error ? 'invalid' : undefined}><span>{t(language, label)}</span>{required && <> <b aria-hidden="true">*</b></>}<input id={`quote-${name}`} name={name} autoComplete={autoComplete} required={required} aria-required={required} aria-invalid={error ? true : undefined} aria-describedby={error ? errorId : undefined} maxLength={name === 'name' ? 100 : 200} placeholder={t(language, placeholder)} onChange={() => onChange(name)} /><FieldError id={errorId} message={error} /></label>;
}

export default function QuoteForm({ language }: { language: Language }) {
  const formRef = useRef<HTMLFormElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [dateMin, setDateMin] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [summary, setSummary] = useState('');
  const [mailHref, setMailHref] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  useEffect(() => { setDateMin(localDate()); }, []);
  useEffect(() => {
    function onMaterial(event: Event) {
      const id = (event as CustomEvent<{ id: string }>).detail?.id;
      if (!id) return;
      setSelectedMaterial(id);
      setErrors(current => {
        if (!current.material) return current;
        const next = { ...current };
        delete next.material;
        return next;
      });
    }
    addEventListener(MATERIAL_EVENT, onMaterial);
    return () => removeEventListener(MATERIAL_EVENT, onMaterial);
  }, []);

  function clearError(name: string) {
    setErrors(current => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }
  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const value = (name: string) => String(new FormData(form).get(name) ?? '').trim();
    const nextErrors: FieldErrors = {};
    for (const name of ['name', 'phone', 'pickup', 'delivery', 'quantity']) {
      if (!value(name)) nextErrors[name] = t(language, 'spaceError');
    }
    if (!value('material')) nextErrors.material = t(language, 'materialError');
    if (value('phone') && !/^[0-9+() .-]{7,20}$/.test(value('phone'))) nextErrors.phone = t(language, 'phoneError');
    const date = value('date');
    if (date && date < localDate()) nextErrors.date = t(language, 'dateError');
    setErrors(nextErrors);
    const order = ['name', 'phone', 'material', 'pickup', 'delivery', 'quantity', 'date'];
    const first = order.find(name => nextErrors[name]);
    if (first) {
      document.getElementById(`quote-${first}`)?.focus();
      return;
    }
    const data = Object.fromEntries(Array.from(new FormData(form), ([key, fieldValue]) => [key, String(fieldValue).trim()]));
    const formattedDate = data.date ? new Intl.DateTimeFormat(language === 'fr' ? 'fr-CM' : 'en-CM', { dateStyle: 'long' }).format(new Date(`${data.date}T12:00:00`)) : '';
    const phone = data.phone.startsWith('+') ? data.phone : `+237 ${data.phone}`;
    const body = [t(language, 'summaryHeading'), '', `${t(language, 'nameLabel')}: ${data.name}`, data.company ? `${t(language, 'companySummary')}: ${data.company}` : null, `${t(language, 'phoneSummary')}: ${phone}`, `${t(language, 'materialLabel')}: ${t(language, data.material as TranslationKey)}`, `${t(language, 'pickupLabel')}: ${data.pickup}`, `${t(language, 'deliveryLabel')}: ${data.delivery}`, `${t(language, 'quantityLabel')}: ${data.quantity}`, formattedDate ? `${t(language, 'dateLabel')}: ${formattedDate}` : null, data.information ? `${t(language, 'informationSummary')}: ${data.information}` : null, `${t(language, 'languageSummary')}: ${language === 'fr' ? 'Français' : 'English'}`].filter(line => line !== null).join('\n');
    setSummary(body);
    setCopyStatus('');
    setMailHref(mailtoHref(`${t(language, 'subject')} — ${t(language, data.material as TranslationKey)} — ${data.name}`, body));
    dialogRef.current?.showModal();
  }
  async function copyRequest() {
    try { await navigator.clipboard.writeText(summary); setCopyStatus(t(language, 'copied')); }
    catch { const node = document.getElementById('request-summary'); if (node) { const range = document.createRange(); range.selectNodeContents(node); const selection = window.getSelection(); selection?.removeAllRanges(); selection?.addRange(range); } setCopyStatus(t(language, 'copyFailed')); }
  }
  return <>
    <form id="quote-form" ref={formRef} noValidate onSubmit={prepareRequest} onInput={event => { if (event.target instanceof HTMLElement && event.target.id.startsWith('quote-')) clearError(event.target.id.replace('quote-', '')); }}>
      <div className="form-heading"><h3>{t(language, 'journeyDetails')}</h3><span>{t(language, 'requiredNote')}</span></div>
      <div className="form-grid">
        <Field language={language} name="name" label="nameLabel" placeholder="namePlaceholder" autoComplete="name" error={errors.name} onChange={clearError} />
        <Field language={language} name="company" label="companyLabel" placeholder="companyPlaceholder" autoComplete="organization" required={false} error={errors.company} onChange={clearError} />
        <label htmlFor="quote-phone" className={errors.phone ? 'invalid' : undefined}><span>{t(language, 'phoneLabel')}</span> <b aria-hidden="true">*</b><div className="phone-input"><span>+237</span><input id="quote-phone" name="phone" autoComplete="tel-national" type="tel" inputMode="tel" required aria-required="true" aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? 'quote-phone-error' : undefined} minLength={7} maxLength={20} placeholder="6XX XXX XXX" onChange={() => clearError('phone')} /></div><FieldError id="quote-phone-error" message={errors.phone} /></label>
        <label htmlFor="quote-material" className={errors.material ? 'invalid' : undefined}><span>{t(language, 'materialLabel')}</span> <b aria-hidden="true">*</b><select id="quote-material" name="material" required aria-required="true" aria-invalid={errors.material ? true : undefined} aria-describedby={errors.material ? 'quote-material-error' : undefined} value={selectedMaterial} onChange={event => { setSelectedMaterial(event.target.value); clearError('material'); }}><option value="">{t(language, 'selectMaterial')}</option>{materials.map(item => <option value={item.id} key={item.id}>{t(language, item.id)}</option>)}<option value="other">{t(language, 'other')}</option></select><FieldError id="quote-material-error" message={errors.material} /></label>
        <Field language={language} name="pickup" label="pickupLabel" placeholder="pickupPlaceholder" error={errors.pickup} onChange={clearError} />
        <Field language={language} name="delivery" label="deliveryLabel" placeholder="deliveryPlaceholder" error={errors.delivery} onChange={clearError} />
        <Field language={language} name="quantity" label="quantityLabel" placeholder="quantityPlaceholder" error={errors.quantity} onChange={clearError} />
        <label htmlFor="quote-date" className={errors.date ? 'invalid' : undefined}><span>{t(language, 'dateLabel')}</span><input id="quote-date" name="date" type="date" min={dateMin} aria-invalid={errors.date ? true : undefined} aria-describedby={errors.date ? 'quote-date-error' : undefined} onChange={() => clearError('date')} /><FieldError id="quote-date-error" message={errors.date} /></label>
        <label className="full-width" htmlFor="quote-information"><span>{t(language, 'informationLabel')}</span><textarea id="quote-information" name="information" rows={3} maxLength={2000} placeholder={t(language, 'informationPlaceholder')} /></label>
      </div>
      <div className="form-buttons"><button type="submit" className="button gold"><ButtonContent icon="mail">{t(language, 'prepareRequest')}</ButtonContent></button><SecondaryContact language={language} /></div>
      <p className="form-note">{t(language, 'formNote')}</p>
    </form>
    <dialog ref={dialogRef} id="request-dialog" aria-labelledby="dialog-title" onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialogRef.current?.close(); } }}>
      <button type="button" className="dialog-close" aria-label={t(language, 'dialogClose')} onClick={() => dialogRef.current?.close()}>×</button><div className="dialog-icon"><Icon name="document" /></div><h2 id="dialog-title">{t(language, 'reviewTitle')}</h2><p>{t(language, 'reviewIntro')}</p><pre id="request-summary">{summary}</pre><div className="dialog-actions"><a href={mailHref} className="button gold"><ButtonContent icon="mail">{t(language, 'openEmail')}</ButtonContent></a><button type="button" className="button secondary" onClick={copyRequest}>{t(language, 'copyRequest')}</button></div><p className="copy-status" role="status">{copyStatus}</p><p className="dialog-note">{t(language, 'reviewNote')}</p>
    </dialog>
  </>;
}
