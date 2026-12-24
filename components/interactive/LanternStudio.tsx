'use client';

import { useId, useRef, useState } from 'react';
import { Download, Pause, Play } from 'lucide-react';
import { useTranslation } from '@/components/Locale';
import { downloadSvg } from '@/lib/downloadSvg';

const palettes = [
  { name: 'Amber rose', paper: '#ffc15b', trim: '#f9606f' },
  { name: 'Lagoon blue', paper: '#67ecd8', trim: '#506bd7' },
  { name: 'Orchid', paper: '#eda5ff', trim: '#b850aa' },
  { name: 'Pearl and gold', paper: '#ffeecc', trim: '#bf913c' },
];

export default function LanternStudio() {
  const t = useTranslation();
  const [panelCount, setPanelCount] = useState(8);
  const [streamerCount, setStreamerCount] = useState(6);
  const [glow, setGlow] = useState(75);
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [moving, setMoving] = useState(true);
  const [nightSky, setNightSky] = useState(true);
  const svg = useRef<SVGSVGElement>(null);
  const id = useId().replace(/[^a-z0-9]/gi, '');
  const { paper, trim } = palettes[paletteIndex];
  const vertices = Array.from({ length: panelCount }, (_, index) => {
    const angle = index * Math.PI * 2 / panelCount - Math.PI / 2;
    return [300 + 114 * Math.cos(angle), 207 + 108 * Math.sin(angle)];
  });

  return (
    <div className="studio-panel sim-grid">
      <div className="sim-visual lantern-view">
        <svg ref={svg} viewBox="0 0 600 430" width="600" height="430" xmlns="http://www.w3.org/2000/svg" role="img"
          aria-label={t('Generated paper lantern with a folded frame and colourful hanging streamers')}>
          <defs>
            <radialGradient id={id + '-glow'}>
              <stop stopColor={paper} stopOpacity={glow / 100} />
              <stop offset="1" stopColor={paper} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id + '-fold'} x1="0" x2="1" y1="0" y2="1">
              <stop stopColor={trim} />
              <stop offset="1" stopColor={paper} />
            </linearGradient>
          </defs>
          <rect width="600" height="430" fill={nightSky ? '#15142e' : '#475976'} />
          {Array.from({ length: 22 }, (_, index) => (
            <circle key={index} cx={17 + 83 * index % 570} cy={21 + 53 * index % 389}
              r={index % 4 === 0 ? 2 : 1} fill={paper} opacity=".23" />
          ))}
          <g className={moving ? 'lantern-swing' : undefined}>
            <path d="M300 0v101" stroke={paper} strokeOpacity=".7" strokeWidth="2" />
            <circle cx="300" cy="216" r="188" fill={'url(#' + id + '-glow)'} />
            <polygon points={vertices.map(vertex => vertex.join(',')).join(' ')}
              fill={'url(#' + id + '-fold)'} stroke={paper} strokeWidth="4" />
            {vertices.map(([x, y], index) => {
              const [nextX, nextY] = vertices[(index + 1) % panelCount];
              return <path key={index} d={'M300 207L' + x + ' ' + y + 'L' + nextX + ' ' + nextY + 'Z'}
                fill={index % 2 ? paper : trim} fillOpacity={index % 2 ? .47 : .53}
                stroke={paper} strokeOpacity=".44" strokeWidth="2" />;
            })}
            <circle cx="300" cy="207" r="16" fill={paper} fillOpacity=".9" stroke={trim} strokeWidth="3" />
            {Array.from({ length: streamerCount }, (_, index) => {
              const x = 246 + 108 * index / Math.max(1, streamerCount - 1);
              return <path key={index} d={'M' + x + ' 307q-6 28 3 50t-4 ' + (19 + index % 3 * 4)}
                fill="none" stroke={index % 2 ? trim : paper} strokeWidth="5" strokeLinecap="round" />;
            })}
          </g>
        </svg>
      </div>
      <div className="sim-controls">
        <h2>{t('Build in paper and light')}</h2>
        <p>{t('Compare different numbers of folds and streamers, then see what changes when the same lantern moves from twilight to a dark sky.')}</p>
        <label className="range-field">
          {t('Frame panels ')}<output>{panelCount}</output>
          <input type="range" min="4" max="12" value={panelCount} onChange={event => setPanelCount(+event.target.value)} />
        </label>
        <label className="range-field">
          {t('Paper streamers ')}<output>{streamerCount}</output>
          <input type="range" min="2" max="11" value={streamerCount} onChange={event => setStreamerCount(+event.target.value)} />
        </label>
        <label className="range-field">
          {t('Glow ')}<output>{glow}%</output>
          <input type="range" min="10" max="100" value={glow} onChange={event => setGlow(+event.target.value)} />
        </label>
        <div className="palette-buttons" role="group" aria-label={t('Paper colours')}>
          {palettes.map((palette, index) => (
            <button key={palette.name} aria-pressed={paletteIndex === index} onClick={() => setPaletteIndex(index)}>
              <span><i style={{ background: palette.paper }} /><i style={{ background: palette.trim }} /></span>
              {t(palette.name)}
            </button>
          ))}
        </div>
        <label className="check-field">
          <input type="checkbox" checked={nightSky} onChange={event => setNightSky(event.target.checked)} />
          {t(' Night sky')}
        </label>
        <div className="challenge-actions">
          <button className="button quiet" onClick={() => setMoving(!moving)}>
            {moving ? <Pause size={16} /> : <Play size={16} />}{' '}{t(moving ? 'Pause lantern' : 'Move lantern')}
          </button>
          <button className="button primary" onClick={() => { if (svg.current) downloadSvg(svg.current, 'ceylon-paper-lantern.svg'); }}>
            <Download size={16} />{t(' Download SVG')}
          </button>
        </div>
      </div>
    </div>
  );
}
