'use client';
import { useTranslation } from '@/components/Locale';
import Image from 'next/image';
import type { ReactNode } from 'react';

interface PageIntroProps {
  title: string;
  description: string;
  image?: string;
  kicker?: ReactNode;
  actions?: ReactNode;
  compact?: boolean;
}

export default function PageIntro({ title, description, image, kicker, actions, compact }: PageIntroProps) {
  const t = useTranslation();
  return <header className={['page-hero', compact && 'page-hero-compact', !image && 'page-hero-text'].filter(Boolean).join(' ')}>
    {image && <div className="page-hero-image" aria-hidden="true">
      <Image src={image} alt="" fill loading="eager" fetchPriority="high" sizes="(max-width: 600px) 92vw, (max-width: 1384px) 75vw, 990px" />
    </div>}
    <div className="page-hero-copy">
      {kicker && <p className="mono page-hero-kicker">{t(kicker)}</p>}
      <h1>{t(title)}</h1>
      <p className="page-hero-description">{t(description)}</p>
      {actions && <div className="page-hero-actions">{actions}</div>}
    </div>
  </header>;
}
