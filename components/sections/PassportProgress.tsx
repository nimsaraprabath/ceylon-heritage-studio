'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { passportStops, type StampId } from '@/data/passport';

const storagePrefix = 'heritage-passport:';
const PassportProgress = createContext<{
  stamps: ReadonlySet<StampId>;
  collect: (id: StampId) => void;
}>({ stamps: new Set(), collect: () => {} });

export const usePassportProgress = () => useContext(PassportProgress);

export function PassportProvider({ children }: { children: ReactNode }) {
  const [stamps, setStamps] = useState<ReadonlySet<StampId>>(() => new Set());

  useEffect(() => {
    function loadStamps() {
      try {
        setStamps(new Set(passportStops.filter(({ id }) => localStorage.getItem(storagePrefix + id) === '1').map(({ id }) => id)));
      } catch { /* Stamps can still be collected during this visit. */ }
    }

    function syncStamps(event: StorageEvent) {
      if (event.key === null || event.key.startsWith(storagePrefix)) loadStamps();
    }

    loadStamps();
    window.addEventListener('storage', syncStamps);
    return () => window.removeEventListener('storage', syncStamps);
  }, []);

  function collect(id: StampId) {
    try { localStorage.setItem(storagePrefix + id, '1'); } catch { /* Retain the stamp in memory. */ }
    setStamps(current => current.has(id) ? current : new Set(current).add(id));
  }

  return <PassportProgress.Provider value={{ stamps, collect }}>{children}</PassportProgress.Provider>;
}
