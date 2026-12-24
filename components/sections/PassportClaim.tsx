'use client';

import Link from 'next/link';
import { ArrowUpRight, Check, Stamp } from 'lucide-react';
import type { Language } from '@/data/heritageData';
import { passportCopy, type PassportStop } from '@/data/passport';
import { usePassportProgress } from './PassportProgress';

export default function PassportClaim({ stop, language }: { stop: PassportStop; language: Language }) {
  const { stamps, collect } = usePassportProgress();
  const earned = stamps.has(stop.id);

  return <section className="wrap passport-claim" aria-labelledby="passport-claim-title">
    <div className="passport-claim-panel">
      <div>
        <p className="mono eyebrow">{passportCopy.title[language]}</p>
        <h2 id="passport-claim-title">{stop.title[language]}</h2>
        <p>{stop.activity[language]}</p>
      </div>
      <div className="passport-claim-actions">
        <button className="button primary" type="button" aria-disabled={earned} onClick={() => { if (!earned) collect(stop.id); }}>
          {earned ? <Check size={17} aria-hidden="true" /> : <Stamp size={17} aria-hidden="true" />}
          {earned ? passportCopy.collected[language] : passportCopy.collect[language]}
        </button>
        <Link href="/passport" className="text-link">{passportCopy.open[language]} <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <span className="sr-only" role="status">{earned ? passportCopy.collected[language] : ''}</span>
      </div>
    </div>
  </section>;
}
