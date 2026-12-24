'use client';

import { useTranslation } from '@/components/Locale';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Film, Plus } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { films, gallery } from '@/data/culture';
import { tr } from '@/data/heritageData';
import { Reveal, useLanguage } from './SiteShell';
import PageIntro from './PageIntro';

const title = tr('Sri Lankan Culture','ශ්‍රී ලාංකීය සංස්කෘතිය','இலங்கைப் பண்பாடு');

export default function CultureGallery() {
  const t = useTranslation();
  const language = useLanguage();
  const [filter,setFilter] = useState<'All' | 'Craft' | 'Celebration'>('All');
  const stories = gallery.filter(story => filter === 'All' || story.category === filter);
  return <div className="wrap page-frame culture-page">
    <PageIntro image="/images/theme-vesak.webp" kicker="A gallery of everyday heritage" title={title[language]}
      description="Browse illustrations and original short films about the skills, celebrations and objects people carry into daily life. Then add a story from your own community."
      actions={<><Link className="button primary" href="/culture/my-items"><Plus size={17} aria-hidden="true" />{t(" Make a culture item")}</Link><a className="button secondary" href="#culture-films"><Film size={17} aria-hidden="true" />{t(" Watch the films")}</a></>}
    />
    <section className="culture-section"><div className="section-heading"><div><p className="mono eyebrow">{t("Look closer")}</p><h2>{t("Culture in pictures")}</h2></div><div className="segmented" role="group" aria-label={t("Filter the gallery")}>{(['All','Craft','Celebration'] as const).map(category => <button key={category} aria-pressed={category === filter} onClick={() => setFilter(category)}>{t(category)}</button>)}</div></div>
      <div className="culture-photo-grid">{stories.map(story => <Reveal key={story.id}><article className="culture-photo-card" style={{ '--accent':story.color } as CSSProperties}><div className="culture-photo"><Image fill src={story.image} alt={t(story.alt)} sizes="(max-width:650px) 92vw, (max-width:1050px) 45vw, 580px"/></div><div><p className="mono lab-category">{t(story.category)}{t(" · Illustration")}</p><h3>{t(story.title)}</h3><p>{t(story.description)}</p><details><summary>{t("Explore the story")}</summary><p>{t(story.prompt)}</p></details></div></article></Reveal>)}</div>
    </section>
    <section className="culture-section" id="culture-films"><div className="section-heading"><div><p className="mono eyebrow">{t("Studio films")}</p><h2>{t("Heritage in motion")}</h2><p>{t("Short, silent animations created for the studio. Play either video at your own pace.")}</p></div></div><div className="culture-film-grid">{films.map(film => <article key={film.id} className="context-box culture-film"><video src={film.file} controls preload="metadata" playsInline aria-label={t(film.title)}/><div><p className="mono lab-category">{t("Animation · ")}{t(film.duration)}</p><h3>{t(film.title)}</h3><p>{t(film.description)}</p></div></article>)}</div></section>
    <section className="culture-section archive-promo"><div><p className="mono eyebrow">{t("Your family, your community")}</p><h2>{t("Make your own collection")}</h2><p>{t("Describe an object, record a festival memory, or pair a short video with a story. Give each item a title and tell a reader what makes it meaningful.")}</p></div><Link className="button secondary" href="/culture/my-items">{t("Open my culture items ")}<ArrowUpRight size={17}/></Link></section>
  </div>;
}
