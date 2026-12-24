'use client';

import { useTranslation } from '@/components/Locale';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Play, RotateCcw, Square } from 'lucide-react';

interface Pose { left: number; right: number; bow: number }
const rest: Pose = { left:-22, right:22, bow:0 };
const sequence: Pose[] = [{ left:52, right:28, bow:0 },{ left:29, right:-59, bow:0 },{ left:18, right:-16, bow:21 }, rest];

function endpoint(x: number,y: number,angle: number,length: number) {
  const radians = angle * Math.PI / 180;
  return [x - Math.sin(radians) * length, y + Math.cos(radians) * length];
}

export default function PuppetStage() {
  const t = useTranslation();
  const [pose, setPose] = useState(rest);
  const [damping, setDamping] = useState(15);
  const [cue, setCue] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const current = cue === null ? pose : sequence[cue];
  const animation = reduce ? { duration:0 } : { type:'spring' as const, stiffness:140, damping };

  useEffect(() => {
    if (cue === null) return;
    const timeout = window.setTimeout(() => {
      if (cue === sequence.length - 1) { setPose(rest); setCue(null); }
      else setCue(cue + 1);
    }, 750);
    return () => window.clearTimeout(timeout);
  }, [cue]);

  const updatePose = (name: keyof Pose, value: number) => { setCue(null); setPose({ ...current,[name]:value }); };

  return <div className="studio-panel"><div className="sim-grid"><div className="sim-visual puppet-visual"><svg viewBox="0 0 560 370" role="img" aria-label={t("Illustrated string puppet with independently controlled arms and bow")}><defs><radialGradient id="stage-light"><stop stopColor="#ffc76a" stopOpacity=".5"/><stop offset="1" stopColor="#813871" stopOpacity=".04"/></radialGradient><linearGradient id="puppet-curtain"><stop stopColor="#721b46"/><stop offset=".5" stopColor="#c45470"/><stop offset="1" stopColor="#421738"/></linearGradient></defs><rect width="560" height="370" fill="#20192d"/><ellipse cx="280" cy="195" rx="210" ry="170" fill="url(#stage-light)"/><path d="M0 0H560V36Q280 70 0 36Z M0 0h95Q48 154 85 370H0Z M560 0h-95q47 154 10 370h85Z" fill="url(#puppet-curtain)"/><ellipse cx="280" cy="330" rx="129" ry="17" fill="#130f20"/><path d="M172 38h216" stroke="#cfa879" strokeWidth="6" strokeLinecap="round"/>
      <motion.g animate={{ rotate:current.bow }} transition={animation} style={{ originX:'56%', originY:'10%' }}>
        <path d="M224 191h112l-13 70h-86Z" fill="#f6a94f" stroke="#ffdf91" strokeWidth="3"/><path d="M245 259v51m68-51v51" stroke="#d79c6e" strokeWidth="18" strokeLinecap="round"/><path d="M224 314h30m51 0h29" stroke="#944249" strokeWidth="10" strokeLinecap="round"/><path d="M225 213h110m-105 19h100m-94 16h88" stroke="#963952" strokeWidth="6"/>
        {[{ x:230, anchor:178, angle:current.left },{ x:330, anchor:382, angle:current.right }].map(({x,anchor,angle}) => { const [handX,handY] = endpoint(x,200,angle,69); return <g key={x}><motion.line x1={anchor} y1="40" initial={false} animate={{ x2:handX, y2:handY }} transition={animation} stroke="#f3e2c6" opacity=".62"/><motion.g initial={false} animate={{ rotate:angle }} transition={animation} style={{ transformOrigin:`${x}px 200px` }}><path d={`M${x} 200v58`} stroke="#e78372" strokeWidth="19" strokeLinecap="round"/><circle cx={x} cy="269" r="10" fill="#f2b482" stroke="#ffcf9b"/></motion.g></g>; })}
        <path d="M280 39v79" stroke="#f3e2c6" opacity=".62"/><circle cx="280" cy="149" r="36" fill="#e6a77d" stroke="#ffcb9c" strokeWidth="2"/><path d="M247 136q1-48 35-43 31 1 34 43l-16-6-8-12-15 11z" fill="#442437" stroke="#ffbd69" strokeWidth="3"/><circle cx="266" cy="148" r="3.8" fill="#331d24"/><circle cx="294" cy="148" r="3.8" fill="#331d24"/><path d="M266 163q13 14 28 0" fill="none" stroke="#943951" strokeWidth="3" strokeLinecap="round"/><circle cx="280" cy="213" r="12" fill="#ffdd91" stroke="#963951" strokeWidth="3"/>
      </motion.g></svg></div><div className="sim-controls"><h2>{t("Pull the strings")}</h2>
      {([{ id:'left', title:'Left arm' }, { id:'right', title:'Right arm' }, { id:'bow', title:'Body lean' }] as const).map(({id,title}) => <label key={id} className="range-field">{title}<output>{current[id]}°</output><input type="range" min={id === 'bow' ? -25 : -74} max={id === 'bow' ? 25 : 74} value={current[id]} onChange={event => updatePose(id,+event.target.value)} /></label>)}
      <label className="range-field">{t("Damping ")}<output>{damping}</output><input type="range" min="4" max="34" value={damping} onChange={event => setDamping(+event.target.value)} /></label>
      <div className="challenge-actions"><button className="button primary" onClick={() => { if (cue === null) setCue(0); else { setPose(current); setCue(null); } }}>{cue === null ? <Play size={16}/> : <Square size={16}/>} {t(cue === null ? 'Play greeting' : 'Stop greeting')}</button><button className="button quiet" onClick={() => { setCue(null); setPose(rest); setDamping(15); }}><RotateCcw size={16}/>{t(" Reset")}</button></div></div></div></div>;
}
