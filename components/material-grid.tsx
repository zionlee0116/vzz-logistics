'use client';

import Icon from './icon';
import Photo from './photo';
import { announceMaterial } from './events';
import { materials } from '../lib/photos';
import { t, type Language, type TranslationKey } from '../lib/i18n';

export default function MaterialGrid({ language }: { language: Language }) {
  return <div className="materials-grid">{materials.map(item => <button type="button" className={`material-card ${item.id}`} key={item.id} onClick={() => announceMaterial(item.id, `${t(language, item.id as TranslationKey)} ${t(language, 'selected')}`)}><span className="material-photo"><Photo src={item.image} alt={item.alt[language]} fill sizes="(max-width: 600px) 50vw, 33vw" /></span><span className="material-name"><Icon name="truck" /><strong>{t(language, item.id)}</strong><span className="card-plus" aria-hidden="true">+</span></span></button>)}</div>;
}
