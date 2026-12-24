'use client';

import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Download, Grid3X3, RotateCcw } from 'lucide-react';
import { formatMessage, useTranslation } from '@/components/Locale';
import { downloadSvg } from '@/lib/downloadSvg';

const gridSize = 12;
const cells = Array.from({ length: gridSize ** 2 }, (_, index) => ({
  row: Math.floor(index / gridSize),
  column: index % gridSize,
}));
const presets = {
  diamond: cells.map(({ row, column }) => [3, 4, 7, 8, 11].includes(Math.round(Math.abs(row - 5.5) + Math.abs(column - 5.5)))),
  twill: cells.map(({ row, column }) => (row + column) % 4 < 2),
  plain: cells.map(({ row, column }) => (row + column) % 2 === 0),
};
const presetNames = Object.keys(presets) as (keyof typeof presets)[];
const arrowOffsets: Partial<Record<string, number>> = {
  ArrowRight: 1,
  ArrowLeft: -1,
  ArrowDown: gridSize,
  ArrowUp: -gridSize,
};
const defaultWarp = '#f5ae63';
const defaultWeft = '#246f72';

export default function WeaveDesigner() {
  const t = useTranslation();
  const [crossings, setCrossings] = useState(presets.diamond);
  const [warp, setWarp] = useState(defaultWarp);
  const [weft, setWeft] = useState(defaultWeft);
  const [mirror, setMirror] = useState(true);
  const [focusedCell, setFocusedCell] = useState(0);
  const svg = useRef<SVGSVGElement>(null);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const offset = arrowOffsets[event.key];
    if (offset === undefined) return;
    event.preventDefault();
    const nextIndex = (index + offset + cells.length) % cells.length;
    const nextCell = event.currentTarget.parentElement?.children.item(nextIndex);
    if (nextCell instanceof HTMLElement) nextCell.focus();
  }

  function toggleCrossing(index: number) {
    const { row, column } = cells[index];
    const mirroredIndex = row * gridSize + gridSize - 1 - column;
    setCrossings(previous => previous.map((crossing, cellIndex) =>
      cellIndex === index || (mirror && cellIndex === mirroredIndex) ? !previous[index] : crossing,
    ));
  }

  function reset() {
    setCrossings(presets.diamond);
    setWarp(defaultWarp);
    setWeft(defaultWeft);
    setMirror(true);
  }

  return (
    <div className="studio-panel sim-grid">
      <div className="weave-workspace">
        <div className="thread-grid" role="group" aria-label={t('Weave draft. Use arrow keys to move and Space to change a crossing.')}>
          {crossings.map((warpOnTop, index) => (
            <button key={index}
              tabIndex={focusedCell === index ? 0 : -1}
              aria-label={formatMessage(t('Row {row}, column {column}, {thread} on top'), {
                row: cells[index].row + 1,
                column: cells[index].column + 1,
                thread: t(warpOnTop ? 'warp' : 'weft'),
              })}
              aria-pressed={warpOnTop}
              onFocus={() => setFocusedCell(index)}
              onKeyDown={event => moveFocus(event, index)}
              onClick={() => toggleCrossing(index)}
              style={{ backgroundColor: warpOnTop ? warp : weft }}>
              <span className={warpOnTop ? 'warp-line' : 'weft-line'} />
            </button>
          ))}
        </div>
        <p className="note">{t('Vertical lines show warp on top. Horizontal lines show weft on top.')}</p>
      </div>
      <div className="sim-controls">
        <h2>{t('Pattern and thread')}</h2>
        <p>{t('Tap a crossing to bring the other thread to the top. Use mirrored editing to build a balanced geometric motif.')}</p>
        <div className="challenge-actions">
          {presetNames.map(name => (
            <button key={name} className="button quiet weave-preset" onClick={() => setCrossings(presets[name])}>
              <Grid3X3 size={15} />{t(name)}
            </button>
          ))}
        </div>
        <div className="color-controls">
          <label>{t('Warp')}<input type="color" value={warp} onChange={event => setWarp(event.target.value)} /></label>
          <label>{t('Weft')}<input type="color" value={weft} onChange={event => setWeft(event.target.value)} /></label>
        </div>
        <label className="check-field">
          <input type="checkbox" checked={mirror} onChange={event => setMirror(event.target.checked)} />
          {t(' Mirror crossings left to right')}
        </label>
        <div className="challenge-actions">
          <button className="button primary" onClick={() => { if (svg.current) downloadSvg(svg.current, 'dumbara-inspired-weave.svg'); }}>
            <Download size={16} />{t(' Download SVG')}
          </button>
          <button className="button quiet" onClick={reset}><RotateCcw size={16} />{t(' Reset')}</button>
        </div>
        <svg ref={svg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320"
          className="sr-only" aria-hidden="true">
          <rect width="320" height="320" rx="12" fill="#1d1626" />
          {crossings.map((warpOnTop, index) => {
            const { row, column } = cells[index];
            const x = 16 + 24 * column;
            const y = 16 + 24 * row;
            return (
              <g key={index}>
                <rect x={x} y={y} width="23" height="23" rx="1" fill={warpOnTop ? warp : weft} />
                <path d={warpOnTop ? 'M' + (x + 12) + ' ' + (y + 3) + 'v17' : 'M' + (x + 3) + ' ' + (y + 12) + 'h17'}
                  stroke="#161121" strokeOpacity=".35" strokeWidth="2" />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
