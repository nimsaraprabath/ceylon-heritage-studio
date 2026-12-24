'use client';

import { useTranslation } from '@/components/Locale';

import { useEffect, useState } from 'react';
import { CloudRain, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { advanceCascade, capacity, initialCascade } from '@/lib/cascade';

export default function CascadeLab() {
  const t = useTranslation();
  const [state, setState] = useState(initialCascade);
  const [rain, setRain] = useState(26);
  const [gate, setGate] = useState(52);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const tick = window.setInterval(() => setState(previous => advanceCascade(previous, { rain, gate })), 740);
    return () => window.clearInterval(tick);
  }, [running, rain, gate]);

  return <div className="studio-panel"><div className="cascade-layout">
    <div><div className="sim-visual cascade-visual" aria-label={t("Upper, middle and lower tank water levels")} role="img">
      <svg viewBox="0 0 700 330" aria-hidden="true"><defs><linearGradient id="cascade-water" x2="0" y2="1"><stop stopColor="#4af6d2"/><stop offset="1" stopColor="#1677af"/></linearGradient><pattern id="paddy-field" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="9" height="9" fill="#477946"/><path d="M0 0v9" stroke="#b5d372" strokeWidth="2"/></pattern></defs>
        <circle cx="550" cy="62" r="38" fill="#e9c76b" opacity=".85"/><path d="M0 175 83 91l73 57 88-78 130 98 120-37 110 35 96-44v208H0Z" fill="#234d47"/><path d="M0 214 110 168l102 14 128-17 79 39 110 6 171 45v75H0Z" fill="#203c3c"/>
        <path className={running && (gate > 0 || state.field > 0) ? 'cascade-flow' : ''} d="M222 139q34 1 40 49h44m143 33q21 0 28 45h29m134 5q27 4 38 34" fill="none" stroke="#60e0e3" strokeWidth="4" strokeDasharray="7 6" />
        {state.storage.map((water, index) => { const x = 48 + 207 * index; const y = 86 + 68 * index; const height = water / capacity[index] * 65; return <g key={index} transform={`translate(${x} ${y})`}><path d="M0 0v72h171V0" fill="#142932" stroke="#bdaf80" strokeWidth="4"/><rect x="3" y={70 - height} width="165" height={height} rx="2" fill="url(#cascade-water)" className="cascade-level"/><text x="85" y="97" textAnchor="middle">{['UPPER WEWA','MIDDLE WEWA','LOWER WEWA'][index]}</text></g>; })}
        <path d="M607 299h80l13 31h-116z" fill="url(#paddy-field)" />
      </svg>
    </div><dl className="sim-meter">{state.storage.map((volume,index) => <div key={index}><dt>{['Upper','Middle','Lower'][index]}{t(" storage")}</dt><dd>{volume.toFixed(1)} / {capacity[index]}</dd></div>)}<div><dt>{t("Field supply")}</dt><dd>{state.field.toFixed(1)}</dd></div></dl></div>
    <div className="sim-controls"><h2>{t("Water controls")}</h2><label className="range-field"><span><CloudRain size={17}/>{t(" Rain per day")}</span><output>{rain}{t(" mm")}</output><input type="range" min="0" max="100" value={rain} onChange={event => setRain(+event.target.value)} /></label>
      <label className="range-field">{t("Gate opening ")}<output>{gate}%</output><input type="range" min="0" max="100" value={gate} onChange={event => setGate(+event.target.value)} /></label>
      <div className="challenge-actions"><button className="button primary" onClick={() => setRunning(!running)}>{running ? <Pause size={16}/> : <Play size={16}/>} {t(running ? 'Pause' : 'Run days')}</button><button className="button quiet" disabled={running} onClick={() => setState(previous => advanceCascade(previous, { rain, gate }))}><SkipForward size={16}/>{t(" Next day")}</button><button className="button quiet" onClick={() => { setRunning(false); setState(initialCascade); setRain(26); setGate(52); }}><RotateCcw size={16}/>{t(" Reset")}</button></div>
      <p className="note">{t("Day ")}{state.day}{t(" · Total delivered ")}{state.delivered.toFixed(1)}{t(" model volume units. This model sends a day’s releases and spills downstream in the same step.")}</p>
    </div></div></div>;
}
