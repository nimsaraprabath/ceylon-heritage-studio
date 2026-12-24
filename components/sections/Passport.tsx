'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, AudioLines, Check, Droplets, Fan, Grid3X3, LampCeiling, ScanLine, Stamp } from 'lucide-react';
import type { CSSProperties } from 'react';
import { passportCopy, passportStops, type PassportStop } from '@/data/passport';
import { usePassportProgress } from './PassportProgress';
import { useLanguage } from './SiteShell';

const stampIcons = {
  rhythm: AudioLines,
  script: ScanLine,
  water: Droplets,
  dance: Fan,
  lantern: LampCeiling,
  weave: Grid3X3,
};

function Seal({ stop, earned }: { stop: PassportStop; earned: boolean }) {
  const Icon = stampIcons[stop.id];
  return <span className="passport-seal" data-earned={earned} style={{ '--stamp-ink': stop.color } as CSSProperties} aria-hidden="true">
    <Icon size={22} strokeWidth={1.7} />
    {earned && <span className="passport-seal-check"><Check size={11} strokeWidth={3} /></span>}
  </span>;
}

export function PassportTeaser() {
  const language = useLanguage();
  const { stamps } = usePassportProgress();

  return <section className="wrap passport-teaser" aria-labelledby="passport-teaser-title">
    <div className="passport-teaser-content">
      <div>
        <h2 id="passport-teaser-title">{passportCopy.title[language]}</h2>
        <p>{passportCopy.invitation[language]}</p>
        <Link href="/passport" className="text-link">{passportCopy.open[language]} <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="passport-teaser-seals">
        {[passportStops[0], passportStops[2], passportStops[4]].map(stop => <Seal key={stop.id} stop={stop} earned={stamps.has(stop.id)} />)}
      </div>
    </div>
  </section>;
}

export default function Passport() {
  const language = useLanguage();
  const { stamps } = usePassportProgress();
  const nextStop = passportStops.find(stop => !stamps.has(stop.id));
  const format = new Intl.NumberFormat(language);
  const count = format.format(stamps.size);
  const total = format.format(passportStops.length);

  return <div className="wrap passport-page">
    <header className="passport-cover">
      <Image src="/images/theme-ceylon.webp" alt="" fill sizes="(max-width: 800px) 95vw, 1280px" loading="eager" fetchPriority="high" />
      <div className="passport-cover-content">
        <span className="passport-cover-icon" aria-hidden="true"><Stamp size={21} /></span>
        <h1>{passportCopy.title[language]}</h1>
        <p>{passportCopy[nextStop ? 'instructions' : 'completedInstructions'][language]}</p>
        {nextStop && <Link href={nextStop.href} className="button primary">
          {passportCopy[stamps.size ? 'resume' : 'start'][language]} <ArrowRight size={17} aria-hidden="true" />
        </Link>}
      </div>
      <div className="passport-progress">
        <p role="status">
          {!nextStop && <span className="passport-complete"><Check size={19} aria-hidden="true" /> {passportCopy.complete[language]}</span>}
          <span className="passport-count"><strong>{count}</strong> / {total}</span>
          <span id="passport-progress-label">{passportCopy.progress[language]}</span>
        </p>
        <progress aria-labelledby="passport-progress-label" value={stamps.size} max={passportStops.length} />
        <small>{passportCopy.saved[language]}</small>
      </div>
    </header>
    <section className="passport-trail" aria-labelledby="passport-trail-title">
      <div className="section-heading">
        <div><h2 id="passport-trail-title">{passportCopy.trail[language]}</h2></div>
      </div>
      <ul className="passport-grid">
        {passportStops.map(stop => {
          const earned = stamps.has(stop.id);
          return <li key={stop.id}>
            <Link href={stop.href} className="passport-card" data-earned={earned} style={{ '--stamp-ink': stop.color } as CSSProperties}>
              <div className="passport-card-image">
                <Image src={stop.image} alt="" fill sizes="(max-width: 520px) 92vw, (max-width: 900px) 47vw, 410px" />
                <Seal stop={stop} earned={earned} />
              </div>
              <div className="passport-card-body">
                <h3>{stop.title[language]}</h3>
                <p>{stop.activity[language]}</p>
                <div className="passport-card-actions">
                  <span className="text-link">{passportCopy[earned ? 'revisit' : 'visit'][language]} <ArrowUpRight size={16} aria-hidden="true" /></span>
                  {earned && <small>{passportCopy.collected[language]}</small>}
                </div>
              </div>
            </Link>
          </li>;
        })}
      </ul>
    </section>
  </div>;
}
