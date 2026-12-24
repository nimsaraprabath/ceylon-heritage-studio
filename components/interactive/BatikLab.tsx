'use client';

import { useTranslation } from '@/components/Locale';

import { useState } from 'react';
import { useLabCue } from './LabSound';
import { Download, Shuffle, Sparkles } from 'lucide-react';
import { applyPrompt, drawBatik, palettes, type BatikParameters, type DyePalette, type Motif } from '@/lib/batik';

export default function BatikLab() {
  const t = useTranslation();
  const cue = useLabCue();
  const [params, setParams] = useState<BatikParameters>({ symmetry:8, density:4, palette:'natural', motif:'mixed', seed:36 });
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState('');
  const svg = drawBatik(params);

  function update<K extends keyof BatikParameters>(key: K, value: BatikParameters[K]) {
    setParams(prev => ({ ...prev, [key]:value }));
  }

  function download() {
    const url = URL.createObjectURL(new Blob([svg], { type:'image/svg+xml;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `ceylon-${params.motif}-${params.seed}.svg`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('SVG exported.');
  }

  return <div className="studio-panel batik-grid">
    <div className="batik-preview" dangerouslySetInnerHTML={{ __html: svg }} />
    <div className="batik-controls"><h2>{t("Pattern controls")}</h2><form className="prompt-box" onSubmit={event => { event.preventDefault(); if (prompt.trim()) { setParams(prev => applyPrompt(prompt, prev)); setStatus('Prompt applied.'); cue(); } }}><label htmlFor="batik-prompt">{t("Cultural prompt")}</label><div className="prompt-row"><input id="batik-prompt" maxLength={120} value={prompt} onChange={event => setPrompt(event.target.value)} placeholder={t("Teal lotus and vines, 8-fold")}/><button type="submit" className="button quiet square" title={t("Apply prompt")} aria-label={t("Apply prompt")} disabled={!prompt.trim()}><Sparkles size={18} /></button></div><p className="note">{t("A local prompt interpreter builds the design from motif, palette, density and symmetry words.")}</p></form>
    <label className="range-field">{t("Symmetry ")}<output>{params.symmetry}{t("-fold")}</output><input type="range" min="4" max="12" value={params.symmetry} onChange={event => update('symmetry', +event.target.value)} /></label>
    <label className="range-field">{t("Detail density ")}<output>{params.density} / 5</output><input type="range" min="1" max="5" value={params.density} onChange={event => update('density', +event.target.value)} /></label>
    <label className="inline-label">{t("Motif")}<select value={params.motif} onChange={event => update('motif', event.target.value as Motif)}><option value="mixed">{t("Lotus & Liyawela")}</option><option value="lotus">{t("Lotus")}</option><option value="liyawela">{t("Liyawela vines")}</option></select></label>
    <div className="palette-buttons" role="group" aria-label={t("Color palette")}>{Object.entries(palettes).map(([id, palette]) => <button key={id} aria-pressed={id === params.palette} onClick={() => update('palette', id as DyePalette)}><span>{palette.colors.slice(1).map(color => <i key={color} style={{ background: color }} />)}</span>{t(palette.name)}</button>)}</div>
    <div className="control-bar"><button className="button quiet" onClick={() => { update('seed', (params.seed + 1 + Math.floor(Math.random() * 35)) % 100000); setStatus('New variation applied.'); cue(); }}><Shuffle size={16} />{t(" Remix")}</button><button className="button primary" onClick={download}><Download size={16} />{t(" Download SVG")}</button></div><p className="sr-only" role="status">{t(status)}</p></div>
  </div>;
}
