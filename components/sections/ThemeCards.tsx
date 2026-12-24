import Image from 'next/image';
import { Check } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Language } from '@/data/heritageData';
import type { studioThemes, Theme } from '@/data/landmarks';

interface ThemeCardsProps {
  items: readonly typeof studioThemes[number][];
  language: Language;
  selected: Theme;
  onSelect: (theme: Theme) => void;
}

export default function ThemeCards({ items, language, selected, onSelect }: ThemeCardsProps) {
  return <div className="theme-cards">
    {items.map(item => (
      <button
        key={item.id}
        className="theme-card"
        type="button"
        aria-pressed={selected === item.id}
        onClick={() => onSelect(item.id)}
        style={{ '--swatch': item.color, '--swatch-ground': item.ground } as CSSProperties}
      >
        <span className="theme-card-photo">
          <Image src={item.image} alt="" fill sizes="(max-width: 550px) 48vw, (max-width: 900px) 30vw, 320px" />
        </span>
        <span className="theme-card-label">
          <span className="theme-card-name">{item.name[language]}</span>
          <span className="theme-card-caption">{item.caption[language]}</span>
        </span>
        <span className="theme-card-indicator" aria-hidden="true">
          {selected === item.id && <Check size={14} strokeWidth={2.6} />}
        </span>
      </button>
    ))}
  </div>;
}
