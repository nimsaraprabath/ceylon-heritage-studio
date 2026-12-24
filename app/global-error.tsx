'use client';

import { useEffect, useState } from 'react';
import { translate } from '@/components/Locale';
import type { Language } from '@/data/heritageData';

export default function GlobalError() {
  const [language, setLanguage] = useState<Language>('en');
  useEffect(() => {
    try {
      if (localStorage.getItem('heritage-language') === 'si') setLanguage('si');
    } catch { /* The error page also works without storage. */ }
  }, []);
  return <html lang={language}><body>
    <h1>{translate('This page couldn’t load', language)}</h1>
    <p>{translate('A server error occurred. Reload to try again.', language)}</p>
    <button onClick={() => location.reload()}>{translate('Reload', language)}</button>
  </body></html>;
}
