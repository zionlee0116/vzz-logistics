'use client';

import { useEffect, useRef, useState } from 'react';
import { MATERIAL_EVENT } from './events';

export default function Toast() {
  const [toast, setToast] = useState('');
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    function onMaterial(event: Event) {
      const message = (event as CustomEvent<{ message: string }>).detail?.message;
      if (!message) return;
      if (timeout.current) clearTimeout(timeout.current);
      setToast(message);
      timeout.current = setTimeout(() => setToast(''), 6500);
    }
    addEventListener(MATERIAL_EVENT, onMaterial);
    return () => {
      removeEventListener(MATERIAL_EVENT, onMaterial);
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, []);
  return <div id="toast" className={toast ? 'visible' : ''} role="status" aria-live="polite">{toast}</div>;
}
