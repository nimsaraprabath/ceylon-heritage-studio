'use client';

import { useTranslation } from '@/components/Locale';
import { useLabCue } from './LabSound';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ScanLine } from 'lucide-react';
import { leafSamples, type Language } from '@/data/heritageData';
import { recognizeFacsimile } from '@/lib/leafOcr';

const languages: { id: Language; name: string }[] = [{ id:'si', name:'සිංහල' }, { id:'ta', name:'தமிழ்' }, { id:'en', name:'English' }];

export default function OlaDecoder() {
  const t = useTranslation();
  const cue = useLabCue();
  const announcedCompletion = useRef(false);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [scan, setScan] = useState(0);
  const [recognition, setRecognition] = useState<ReturnType<typeof recognizeFacsimile>>([]);
  const range = useRef<HTMLInputElement>(null);
  const leafCanvas = useRef<HTMLCanvasElement>(null);
  const sample = leafSamples[sampleIndex];
  const visible = recognition.filter(word => word.end <= scan + .001).map(word => word.text).join(' ');
  const done = scan === 100 && visible === sample.text.si;

  useEffect(() => {
    if (done && !announcedCompletion.current) cue();
    announcedCompletion.current = done;
  }, [done, cue]);

  useEffect(() => {
    let active = true;
    void document.fonts.load('28px "Noto Sans Sinhala"', sample.text.si).catch(() => []).then(() => {
      if (active && leafCanvas.current) setRecognition(recognizeFacsimile(leafCanvas.current, sample.text.si, leafSamples.map(leaf => leaf.text.si)));
    });
    return () => { active = false; };
  }, [sample]);

  function position(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    setScan(Math.max(0, Math.min(100, Math.round((event.clientX - box.left) / box.width * 104 - 2))));
  }

  return <div className="studio-panel">
    <div className="control-bar"><label className="inline-label">{t("Manuscript ")}<select value={sampleIndex} onChange={event => { setSampleIndex(+event.target.value); setRecognition([]); setScan(0); }}>{leafSamples.map((leaf, index) => <option key={leaf.id} value={index}>{t(leaf.title)}</option>)}</select></label><button className="button quiet" onClick={() => setScan(scan === 100 ? 0 : 100)}><ScanLine size={17} />{t(scan === 100 ? 'Reset scanner' : 'Decode full leaf')}</button></div>
    <div className="scanner-grid">
      <div><p className="mono lab-category">{t("Palm-leaf facsimile")}</p><div className="scan-bed" onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); range.current?.focus({ preventScroll: true }); position(event); }} onPointerMove={event => { if (event.pointerType === 'mouse' || event.currentTarget.hasPointerCapture(event.pointerId)) position(event); }}>
        <div className="palm-leaf" aria-hidden="true"><canvas ref={leafCanvas} /><p lang="si">{sample.text.si}</p></div>
        <div className="scan-tint" aria-hidden="true" style={{ width: `${scan}%` }}></div><div className="scan-laser" aria-hidden="true" style={{ left: `${scan}%` }}></div>
      </div><label className="range-field scan-range">{t("Scanner position ")}<output>{scan}%</output><input ref={range} type="range" min="0" max="100" value={scan} onChange={event => setScan(+event.target.value)} /></label></div>
      <div className="ocr-results"><p className="mono lab-category">{t("Unicode transcription")}</p>{languages.map(({ id, name }) => <div className="translation" key={id}><span lang={id}>{name}</span><p lang={done || id === 'si' && visible ? id : 'en'}>{id === 'si' ? visible || t("Awaiting scan") : done ? sample.text[id] : t("Available when the scan is complete")}</p></div>)}</div>
    </div>
    <div className="context-box"><h2>{t("Historical context")}</h2><p>{t(sample.context)}</p></div><p className="note" role="status">{t(done ? 'Scan complete. ' : '')}{t("The local scanner matches rasterized Sinhala words against a vocabulary for these teaching facsimiles. Tamil and English translations are prepared alongside each sample.")}</p>
  </div>;
}
