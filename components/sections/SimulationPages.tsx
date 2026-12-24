'use client';

import Link from 'next/link';
import type { ReactNode, CSSProperties } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { copy, tr } from '@/data/heritageData';
import type { Simulation } from '@/data/simulations';
import ActivityCards from '../interactive/ActivityCards';
import SimulationCards, { simulationImages } from './SimulationCards';
import { useLanguage } from './SiteShell';
import PageIntro from './PageIntro';

const description = tr('See how a cultural technique behaves when you change the conditions. Try a model, compare outcomes, and record what you discover.', 'තත්ත්ව වෙනස් කරන විට උරුම ශිල්ප ක්‍රියා කරන ආකාරය බලන්න. අනුකරණයක් අත්හදා බලා ඔබේ නිරීක්ෂණ සටහන් කරන්න.', 'சூழ்நிலைகளை மாற்றும்போது மரபுத் தொழில்நுட்பம் எவ்வாறு செயல்படுகிறது என்று பாருங்கள். மாதிரியைச் சோதித்து உங்கள் கண்டறிதல்களைப் பதிவு செய்யுங்கள்.');

export function SimulationsIndex() {
  const language = useLanguage();
  return <div className="wrap page-frame"><PageIntro image={simulationImages['tank-cascade']} kicker={copy.play[language]} title={copy.simulations[language]} description={description[language]} /><SimulationCards /></div>;
}

export function SimulationFrame({ simulation, children }: { simulation:Simulation; children:ReactNode }) {
  const language = useLanguage();
  return <div className="wrap page-frame" style={{ '--accent':simulation.color } as CSSProperties}>
    <Link className="back-link text-link" href="/simulations"><ArrowLeft size={16}/>{copy.simulations[language]}</Link>
    <PageIntro compact image={simulationImages[simulation.id]} kicker={copy.simulations[language]} title={simulation.title[language]} description={simulation.description} />
    {children}
    <ActivityCards id={simulation.id} activities={[{ title:'Run a controlled comparison', instruction:simulation.activity, reflection:simulation.questions[0] }, { title:'Interpret the model', instruction:'Record your setup and compare the two results. Explain which features of the physical process the model represents.', reflection:simulation.questions[1] }]} />
    <Link className="button secondary" href={`/archive/${simulation.story}`}>Read the related heritage story <ArrowUpRight size={16}/></Link>
  </div>;
}
