'use client';

import { useEffect } from 'react';
import { app } from '@/lib/firebase';

export default function FirebaseAnalytics() {
  useEffect(() => {
    async function initializeAnalytics() {
      const { getAnalytics, isSupported } = await import('firebase/analytics');
      if (await isSupported()) {
        getAnalytics(app);
      }
    }

    void initializeAnalytics().catch((error) => {
      console.warn('Firebase Analytics could not be initialized.', error);
    });
  }, []);

  return null;
}
