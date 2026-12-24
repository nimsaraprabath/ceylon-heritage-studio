'use client';

import { formatMessage, useTranslation } from '@/components/Locale';

import { useState, type KeyboardEvent } from 'react';
import { Droplet, Eraser, Flower2, RotateCcw } from 'lucide-react';

const side = 11;
const cloth = '#f8deb2';
const dyes = [{ name:'Indigo', color:'#373779' },{ name:'Madder rose', color:'#b83c63' },{ name:'Turmeric gold', color:'#dfa13d' },{ name:'Teal', color:'#20877f' }] as const;
interface Cell { color: string; wax: boolean; coats: number }
const blank = (): Cell[] => Array.from({length:side * side}, () => ({ color:cloth, wax:false, coats:0 }));
const lotusRows = ['00000100000','00001110000','00101110100','00111111100','00011111000','01001110010','01101110110','00111111100','00011111000','00000100000','00001110000'];

function layer(color: string, dye: string) {
  const read = (hex: string, index: number) => parseInt(hex.slice(index,index+2),16);
  return '#' + [1,3,5].map(index => Math.round(read(color,index)*.41 + read(dye,index)*.59).toString(16).padStart(2,'0')).join('');
}

export default function WaxResist() {
  const t = useTranslation();
  const [cells, setCells] = useState(blank);
  const [dye, setDye] = useState(0);
  const [focus, setFocus] = useState(0);
  const [baths, setBaths] = useState(0);
  const [bathResult, setBathResult] = useState<{ dye: string; count: number }>();
  const [message, setMessage] = useState('Select cells to apply wax.');
  const protectedCount = cells.filter(cell => cell.wax).length;

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const offsets: Record<string, number> = { ArrowLeft:-1,ArrowRight:1,ArrowDown:side,ArrowUp:-side };
    if (!(event.key in offsets)) return;
    event.preventDefault();
    const target = (index + offsets[event.key] + cells.length) % cells.length;
    const next = event.currentTarget.parentElement?.children.item(target);
    if (next instanceof HTMLButtonElement) next.focus();
  }

  return <div className="studio-panel"><div className="sim-grid"><div className="wax-grid" role="group" aria-label={t("Wax-resist cloth. Use arrows to move and Space to toggle wax.")}>
    {cells.map((cell,index) => <button type="button" key={index} tabIndex={focus === index ? 0 : -1} aria-label={formatMessage(t("Row {row}, column {column}"), { row: Math.floor(index / side) + 1, column: index % side + 1 })} aria-pressed={cell.wax} onFocus={() => setFocus(index)} onKeyDown={event => move(event,index)} onClick={() => setCells(previous => previous.map((item,n) => n === index ? { ...item,wax:!item.wax } : item))} style={{ backgroundColor:cell.color }}><span className={cell.wax ? 'wax-mark' : ''}/></button>)}
    </div><div className="sim-controls"><h2>{t("Mask, dye and reveal")}</h2><p>{t("Tap a cell to apply or lift wax. Waxed cells hold their current colour through the next bath.")}</p>
      <div className="palette-buttons sim-dyes" role="group" aria-label={t("Dye bath colour")}>{dyes.map((ink,i) => <button key={ink.name} aria-pressed={dye === i} onClick={() => setDye(i)}><span><i style={{background:ink.color}}/></span>{t(ink.name)}</button>)}</div>
      <div className="challenge-actions"><button className="button quiet" onClick={() => { setCells(previous => previous.map((cell,index) => ({ ...cell, wax:lotusRows[Math.floor(index/side)][index%side] === '1' }))); setMessage('Lotus resist applied.'); }}><Flower2 size={16}/>{t(" Wax a lotus")}</button><button className="button primary" onClick={() => { setCells(previous => previous.map(cell => cell.wax ? cell : { wax:false, color:cell.coats === 0 ? dyes[dye].color : layer(cell.color,dyes[dye].color), coats:cell.coats+1 }));setBaths(baths+1);setBathResult({ dye: dyes[dye].name, count: protectedCount }); setMessage("{dye} bath applied. {count} cells retained their colour."); }}><Droplet size={16}/>{t(" Dip the cloth")}</button><button className="button quiet" onClick={() => { setCells(previous => previous.map(cell => ({ ...cell,wax:false }))); setMessage('Wax lifted. The underlying colours are visible.'); }}><Eraser size={16}/>{t(" Lift wax")}</button><button className="button quiet" onClick={() => { setCells(blank()); setBaths(0); setDye(0); setMessage('Fresh cloth ready.'); }}><RotateCcw size={16}/>{t(" New cloth")}</button></div>
      <p className="note" role="status">{baths} {t(baths === 1 ? 'bath' : 'baths')} · {protectedCount}{t(" protected cells. ")}{bathResult && message === "{dye} bath applied. {count} cells retained their colour." ? formatMessage(t(message), { dye: t(bathResult.dye), count: bathResult.count }) : t(message)}</p></div></div></div>;
}
