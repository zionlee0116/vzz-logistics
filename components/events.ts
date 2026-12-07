'use client';

export const MATERIAL_EVENT = 'vzz-material';

export function announceMaterial(id: string, message: string) {
  window.dispatchEvent(new CustomEvent(MATERIAL_EVENT, { detail: { id, message } }));
  document.getElementById('request')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}
