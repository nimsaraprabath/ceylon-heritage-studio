'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen, Search } from 'lucide-react';
import { artifacts, copy, exhibitions, type Category, type Exhibition } from '@/data/heritageData';
import { LabCards, labIcons } from './Home';
import { useLanguage } from './SiteShell';
import { formatMessage, useTranslation } from '@/components/Locale';
import { labActivities } from '@/data/activities';
import ActivityCards from '@/components/interactive/ActivityCards';
import PageIntro from './PageIntro';
import { simulations, type SimulationId } from '@/data/simulations';
import LabProgress from '@/components/interactive/LabProgress';
import LabSound from '@/components/interactive/LabSound';

const relatedSimulations: Partial<Record<Category, SimulationId>> = {
  rhythm: 'puppet-stage',
  architecture: 'tank-cascade',
  craft: 'wax-resist',
};

export function LabsIndex() {
  const language = useLanguage();
  return (
    <div className="wrap page-frame">
      <PageIntro image="/images/banner-rhythm.webp" kicker={copy.play[language]}
        title={copy.labs[language]} description={copy.featured[language]} />
      <LabProgress />
      <LabCards />
    </div>
  );
}

export function LabFrame({ lab, children }: { lab: Exhibition; children: ReactNode }) {
  const language = useLanguage();
  const t = useTranslation();
  const Icon = labIcons[lab.id];
  const stories = artifacts.filter(artifact => artifact.category === lab.id).slice(0, 3);
  const simulation = simulations.find(item => item.id === relatedSimulations[lab.id]);

  return (
    <div className="wrap page-frame" style={{ '--accent': lab.color } as CSSProperties}>
      <Link className="text-link back-link" href="/labs"><ArrowLeft size={15} />{copy.labs[language]}</Link>
      <PageIntro compact image={'/images/banner-' + lab.id + '.webp'}
        kicker={<><Icon size={17} aria-hidden="true" />{lab.category[language]}</>}
        title={lab.title[language]} description={lab.summary[language]} />
      <LabSound>
        {children}
        <ActivityCards id={lab.id} activities={labActivities[lab.id]} />
      </LabSound>
      <section className="related">
        <h2>{t('Explore the heritage behind this lab')}</h2>
        <div className="related-list">
          {stories.map(artifact => (
            <Link key={artifact.slug} href={'/archive/' + artifact.slug}>{t(artifact.title)}<ArrowUpRight size={16} /></Link>
          ))}
          {simulation && <Link href={'/simulations/' + simulation.id}>{simulation.title[language]}<ArrowUpRight size={16} /></Link>}
        </div>
      </section>
    </div>
  );
}

export function ArchiveIndex() {
  const language = useLanguage();
  const t = useTranslation();
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [query, setQuery] = useState('');
  const term = query.trim().toLocaleLowerCase();
  const matches = artifacts.filter(artifact => {
    if (category !== 'all' && artifact.category !== category) return false;
    const fields = [artifact.title, artifact.subtitle, artifact.context];
    return fields.some(field => field.toLocaleLowerCase().includes(term) || t(field).toLocaleLowerCase().includes(term));
  });

  return (
    <div className="wrap page-frame">
      <PageIntro image="/images/banner-language.webp"
        kicker={formatMessage('{count} ' + t('cultural stories'), { count: artifacts.length })}
        title={copy.archive[language]}
        description="Explore living traditions, historic places and the ideas you can bring into a digital project." />
      <div className="archive-controls">
        <div className="segmented archive-filters" aria-label={t('Filter by discipline')} role="group">
          <button aria-pressed={category === 'all'} onClick={() => setCategory('all')}>{t('All stories')}</button>
          {exhibitions.map(lab => (
            <button key={lab.id} aria-pressed={category === lab.id} onClick={() => setCategory(lab.id)}>{lab.category[language]}</button>
          ))}
        </div>
        <label className="archive-search">
          <Search size={17} />
          <span className="sr-only">{t('Search the archive')}</span>
          <input type="search" placeholder={t('Search the archive')} value={query} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <p className="archive-count mono" role="status">{matches.length} {t(matches.length === 1 ? 'story' : 'stories')}</p>
      {matches.length ? (
        <div className="archive-grid">
          {matches.map(artifact => {
            const lab = exhibitions.find(item => item.id === artifact.category)!;
            const Icon = labIcons[lab.id];
            return (
              <Link href={'/archive/' + artifact.slug} className="archive-card archive-entry" key={artifact.slug}
                style={{ '--accent': lab.color } as CSSProperties}>
                <span className="archive-icon" aria-hidden="true"><Icon size={19} /></span>
                <div className="card-body">
                  <p className="mono lab-category">{lab.category[language]}</p>
                  <h2>{t(artifact.title)}</h2>
                  <p>{t(artifact.subtitle)}</p>
                  <span className="card-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="context-box">
          <p>{t('No stories match your search.')}</p>
          <button className="button quiet" onClick={() => { setQuery(''); setCategory('all'); }}>{t('Clear filters')}</button>
        </div>
      )}
    </div>
  );
}

export function About() {
  const t = useTranslation();
  const language = useLanguage();
  return <div className="wrap page-frame"><PageIntro image="/images/theme-ceylon.webp" kicker={copy.about[language]} title={`${copy.title[language]} ${copy.titleAccent[language]}`} description={copy.tagline[language]} />
    <div className="about-grid"><article className="studio-panel prose"><h2>{t("A living cultural identity")}</h2><p>{t("Sri Lanka’s cultural heritage reflects our identity, history and creativity. Information and communication technology gives us new ways to preserve it, experience it and share it with others.")}</p><p>{t("Ceylon Heritage Studio invites students to reinterpret traditional art, music, languages and stories through digital creativity. Play a simulated drum, read a palm-leaf teaching text, experiment with ancient water control and produce a vector pattern inspired by a living craft.")}</p><h2>{t("How the studio was made")}</h2><p>{t("The imagery is AI-generated illustration. The sound models, manuscript demonstrations and architecture models support classroom exploration. The archive connects each topic with activities you can try.")}</p><Link className="button secondary" href="/archive"><BookOpen size={17}/>{copy.browse[language]}</Link></article><div className="about-image"><Image fill src="/images/story-galle.webp" sizes="(max-width: 780px) 95vw, 540px" alt={t("Illustration of the fort and coastline at Galle at dusk")} /></div></div>
  </div>;
}
