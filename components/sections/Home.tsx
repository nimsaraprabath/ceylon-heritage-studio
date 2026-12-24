'use client';

import { useTranslation } from '@/components/Locale';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, BookOpen, Compass, Droplets, Flower2, ScanLine, Sparkles } from 'lucide-react';
import { artifacts, copy, exhibitions, tr } from '@/data/heritageData';
import { defaultTheme, studioThemes, themeCopy } from '@/data/landmarks';
import { Reveal, useLanguage, useStudioTheme } from './SiteShell';
import { PassportTeaser } from './Passport';
import SimulationCards from './SimulationCards';
import ThemeCards from './ThemeCards';

export const labIcons = { rhythm: AudioLines, language: ScanLine, architecture: Droplets, craft: Flower2 };

export function LabCards() {
  const language = useLanguage();
  return <div className="lab-grid">{exhibitions.map(lab => {
    const Icon = labIcons[lab.id];
    return <Reveal key={lab.id} className="card-lift"><Link className="lab-card" href={`/labs/${lab.id}`} style={{ '--accent': lab.color } as React.CSSProperties}>
      <div className="card-image"><Image src={lab.image} alt="" fill sizes="(max-width: 550px) 92vw, (max-width: 1050px) 45vw, 315px" /><span className="card-icon"><Icon size={19} /></span></div>
      <div className="card-body"><p className="mono lab-category">{lab.category[language]}</p><h3>{lab.title[language]}</h3><p>{lab.summary[language]}</p><span className="card-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span></div>
    </Link></Reveal>;
  })}</div>;
}

const homeText = {
  introducing: tr('Introducing', 'හඳුන්වා දෙමු', 'அறிமுகம்'),
  introduction: tr(
    'Explore Sri Lanka’s living heritage through stories, hands-on labs and creative tools.',
    'කතා, ප්‍රායෝගික විද්‍යාගාර සහ නිර්මාණ මෙවලම් හරහා ශ්‍රී ලංකාවේ ජීවමාන උරුමය ගවේෂණය කරන්න.',
    'கதைகள், செய்முறை ஆய்வகங்கள் மற்றும் படைப்புக் கருவிகள் வழியாக இலங்கையின் வாழும் மரபை ஆராயுங்கள்.',
  ),
  studio: tr('The island is your studio', 'දිවයින ඔබේ කලාගාරයයි', 'தீவே உங்கள் கலைக்கூடம்'),
  studioDescription: tr('Follow the rhythm of a dance, the flow of a tank cascade, or the path of a woven line. Each experiment begins with a tradition and ends with something you can make or measure.', 'නර්තනයක රිද්මය, වැව් එල්ලංගාවක ජල ගලායාම හෝ වියන රටාවක් අනුගමනය කරන්න. එක් එක් අත්හදා බැලීමෙන් ඔබට යමක් මැනීමට හෝ නිර්මාණය කිරීමට හැකිය.', 'நடனத்தின் தாளம், குளத்தொடரின் நீரோட்டம் அல்லது நெசவின் பாதையைப் பின்தொடருங்கள். ஒவ்வொரு சோதனையிலும் ஒன்றை உருவாக்கலாம் அல்லது அளவிடலாம்.'),
  stories: tr('Stories in motion', 'චලනයෙන් කියන කතා', 'இயக்கத்தில் கதைகள்'),
  project: tr('Make it a student project', 'ශිෂ්‍ය ව්‍යාපෘතියක් සාදන්න', 'மாணவர் திட்டத்தை உருவாக்குங்கள்'),
};

const featuredThemes = studioThemes.slice(0, 4);

function ThemeGallery() {
  const language = useLanguage();
  const { theme, select, openPicker } = useStudioTheme();

  return <section id="themes" className="theme-section" aria-labelledby="home-themes-title">
    <div className="wrap">
      <div className="section-heading">
        <div>
          <h2 id="home-themes-title">{themeCopy.title[language]}</h2>
          <p>{themeCopy.description[language]}</p>
        </div>
        <button type="button" className="text-link" aria-haspopup="dialog" aria-controls="theme-picker" onClick={openPicker}>
          {themeCopy.all[language]} <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </div>
      <ThemeCards items={featuredThemes} language={language} selected={theme} onSelect={select} />
    </div>
  </section>;
}

export default function Home() {
  const t = useTranslation();
  const language = useLanguage();
  const { theme } = useStudioTheme();
  const scene = studioThemes.find(item => item.id === theme) ?? defaultTheme;
  const reduce = useReducedMotion();

  return <>
    <section className="hero" aria-labelledby="home-title">
      <AnimatePresence initial={false}>
        <motion.div
          key={scene.id}
          className="hero-scene"
          data-scene={scene.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : .42 }}
          aria-hidden="true"
        >
          <Image
            className="hero-photo"
            src={scene.image}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 550px) 120vw, 100vw"
          />
        </motion.div>
      </AnimatePresence>
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="mono hero-kicker">{copy.eyebrow[language]}</p>
          <h1 id="home-title"><span>{homeText.introducing[language]}</span>{t(' ')}<em>{defaultTheme.name[language]}</em></h1>
          <p className="hero-tagline">{homeText.introduction[language]}</p>
          <div className="hero-actions">
            <Link className="button primary" href="#labs">{copy.explore[language]} <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="button secondary" href="/archive"><BookOpen size={16} aria-hidden="true" /> {copy.browse[language]}</Link>
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#themes" className="hero-theme-link"><ArrowDown size={16} aria-hidden="true" /> {themeCopy.label[language]}</a>
          <div className="hero-location" role="status">
            <Compass size={21} aria-hidden="true" />
            <div><span>{scene.name[language]}</span><small>{scene.caption[language]}</small></div>
          </div>
        </div>
      </div>
    </section>
    <ThemeGallery />
    <PassportTeaser />
    <section id="labs" className="wrap featured"><Reveal className="section-heading"><div><p className="mono eyebrow">{copy.play[language]}</p><h2>{copy.labs[language]}</h2><p>{copy.featured[language]}</p></div><Link className="text-link" href="/labs">{copy.explore[language]} <ArrowUpRight size={16} /></Link></Reveal><LabCards /></section>
    <section className="home-simulations"><div className="wrap home-block"><Reveal className="section-heading"><div><p className="mono eyebrow">{homeText.studio[language]}</p><h2>{copy.simulations[language]}</h2><p>{homeText.studioDescription[language]}</p></div><Link className="text-link" href="/simulations">{copy.simulations[language]} <ArrowUpRight size={16}/></Link></Reveal><SimulationCards/></div></section>
    <section className="wrap home-block"><Reveal className="section-heading"><div><p className="mono eyebrow">{artifacts.length}{t(" cultural stories")}</p><h2>{homeText.stories[language]}</h2></div><Link className="text-link" href="/archive">{copy.browse[language]} <ArrowUpRight size={16}/></Link></Reveal>
      <div className="editorial-grid"><Reveal><Link href="/archive/kandyan-dance" className="editorial-card"><Image fill src="/images/story-dance.webp" alt={t("Illustration of a Kandyan dancer performing in ves costume")} sizes="(max-width: 650px) 90vw, 57vw"/><div><p className="mono eyebrow">{t("Performance")}</p><h3>{t("Kandyan Dance")}</h3><p>{t("Follow the relationship between posture, costume and the drummer’s pulse.")}</p><ArrowUpRight size={20}/></div></Link></Reveal><Reveal><Link href="/archive/dumbara" className="editorial-card"><Image fill src="/images/story-dumbara.webp" alt={t("Illustration of a patterned Dumbara mat and unwoven plant fibres")} sizes="(max-width: 650px) 90vw, 39vw"/><div><p className="mono eyebrow">{t("Weaving")}</p><h3>{t("Dumbara Ratā Kalāla")}</h3><p>{t("Trace how a woven diamond emerges one strand at a time.")}</p><ArrowUpRight size={20}/></div></Link></Reveal></div>
    </section>
    <section className="wrap project-section"><Reveal className="project-frame"><div><p className="mono eyebrow"><Sparkles size={16}/>{t(" Classroom activities")}</p><h2>{homeText.project[language]}</h2><p>{t("Start with one heritage practice. Use the archive for context, run an experiment in the studio and turn your results into a design, a recording or a short digital collection.")}</p></div><ol><li><strong>{t("Observe")}</strong><span>{t("Choose a tradition and note two details worth preserving.")}</span></li><li><strong>{t("Experiment")}</strong><span>{t("Change one setting in a model or lab and compare the results.")}</span></li><li><strong>{t("Create")}</strong><span>{t("Document your work and explain how the original tradition shaped it.")}</span></li></ol></Reveal></section>
    <section className="wrap archive-callout"><Reveal className="archive-promo"><div><h2>{copy.archive[language]}</h2><p>{t("Read about palm-leaf manuscripts, drum repertoires, historic architecture and the materials behind living crafts. Every story comes with a practical activity.")}</p></div><Link className="button secondary" href="/archive"><BookOpen size={16} />{copy.browse[language]}</Link></Reveal></section>
    <section className="wrap culture-home"><Reveal className="archive-promo"><div><p className="mono eyebrow">{t("Photos, short films & your own collection")}</p><h2>{copy.culture[language]}</h2><p>{t("See how clay, cloth, light and food become part of everyday heritage. Use the item studio to keep a record of a tradition from your own community.")}</p></div><Link className="button primary" href="/culture"><Sparkles size={16}/>{t(" Visit Sri Lankan Culture")}</Link></Reveal></section>
  </>;
}
