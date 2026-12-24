'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useTranslation } from '@/components/Locale';

const preferenceKey = 'heritage-lab-sounds';
const cueSource = '/media/interface/lab-confirmation.wav';
const LabCue = createContext<() => void>(() => {});

export function useLabCue() {
  return useContext(LabCue);
}

export default function LabSound({ children }: { children: ReactNode }) {
  const t = useTranslation();
  const [enabled, setEnabled] = useState(false);
  const player = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    try { setEnabled(localStorage.getItem(preferenceKey) === '1'); } catch { /* Keep the default preference. */ }
    return () => { player.current?.pause(); };
  }, []);

  const play = useCallback(() => {
    const audio = player.current ??= new Audio(cueSource);
    audio.volume = 0.25;
    audio.currentTime = 0;
    void audio.play().catch(() => {});
  }, []);

  const cue = useCallback(() => { if (enabled) play(); }, [enabled, play]);

  function toggle() {
    const next = !enabled;
    setEnabled(next);
    try { localStorage.setItem(preferenceKey, next ? '1' : '0'); } catch { /* Keep the choice for this visit. */ }
    if (next) play();
    else player.current?.pause();
  }

  return (
    <LabCue.Provider value={cue}>
      <div className="lab-sound-controls">
        <button type="button" className="button quiet" aria-pressed={enabled} onClick={toggle}>
          {enabled ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
          {t('Lab sound effects')}
        </button>
      </div>
      {children}
    </LabCue.Provider>
  );
}
