'use client';

import { useTranslation } from '@/components/Locale';
import Link from 'next/link';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { ArrowUpRight, Drama, Layers3, Waves } from 'lucide-react';
import { simulations } from '@/data/simulations';
import { Reveal, useLanguage } from './SiteShell';

const icons = { 'tank-cascade':Waves,'puppet-stage':Drama,'wax-resist':Layers3 };
export const simulationImages = {
  'tank-cascade': '/images/simulation-tank-cascade.webp',
  'puppet-stage': '/images/simulation-puppet-stage.webp',
  'wax-resist': '/images/simulation-wax-resist.webp',
};

export default function SimulationCards() {
  const t = useTranslation();
  const language = useLanguage();
  return <div className="sim-cards">{simulations.map(({ id,title,description,color }) => {
    const Icon = icons[id];
    return <Reveal key={id} className="card-lift"><Link className="lab-card directory-card simulation-card" href={`/simulations/${id}`} style={{ '--accent':color } as CSSProperties}>
      <div className="card-image"><Image src={simulationImages[id]} alt="" fill sizes="(max-width: 650px) 92vw, (max-width: 1384px) 32vw, 440px" /><span className="card-icon"><Icon size={19} aria-hidden="true" /></span></div>
      <div className="directory-card-body"><h3>{title[language]}</h3><p>{t(description)}</p><span className="text-link">{t("Open simulation ")}<ArrowUpRight size={16} aria-hidden="true" /></span></div>
    </Link></Reveal>;
  })}</div>;
}
