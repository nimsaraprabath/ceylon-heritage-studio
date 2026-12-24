'use client';

import { useTranslation } from '@/components/Locale';
import { useLabCue } from './LabSound';

import { useEffect, useRef, useState } from 'react';
import { CloudRain, Droplet, Gauge, Play, Pause, RotateCcw, Waves } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { advanceWater, hydraulicStats, type WaterControls, type WaterState } from '@/lib/hydraulics';

type Point = readonly [number, number, number];
interface Face { points: Point[]; fill: string; stroke: string }

const initialWater = { reservoir: 2.85, chamber: .95 };
const initialControls = { rainfall: 55, gate: 48 };

function block(x: number, z: number, width: number, depth: number, base: number, top: number, colors: [string, string, string]): Face[] {
  const a: Point = [x, top, z], b: Point = [x + width, top, z], c: Point = [x + width, top, z + depth], d: Point = [x, top, z + depth];
  const a0: Point = [x, base, z], b0: Point = [x + width, base, z], c0: Point = [x + width, base, z + depth], d0: Point = [x, base, z + depth];
  const stroke = `${colors[0]}aa`;
  return [
    { points:[a0,b0,b,a], fill:colors[2], stroke }, { points:[b0,c0,c,b], fill:colors[1], stroke },
    { points:[c0,d0,d,c], fill:colors[1], stroke }, { points:[d0,a0,a,d], fill:colors[2], stroke },
    { points:[a,b,c,d], fill:colors[0], stroke },
  ];
}

const stone: [string,string,string] = ['#b3926c','#795345','#533c48'];
const water: [string,string,string] = ['#38bfd4','#116980','#123f61'];
const earth: [string,string,string] = ['#375646','#1b3339','#152a32'];
const terracotta: [string,string,string] = ['#bd876e','#925b4f','#613b44'];

function HydraulicScene({ waterState, rainfall, gate, discharge, angle, sigiriya, paused }: { waterState: WaterState; rainfall: number; gate: number; discharge: number; angle: number; sigiriya: boolean; paused: boolean }) {
  const t = useTranslation();
  const yaw = angle * Math.PI / 180;
  const x = ([a,,c]: Point) => a * Math.cos(yaw) - c * Math.sin(yaw);
  const z = ([a,,c]: Point) => a * Math.sin(yaw) + c * Math.cos(yaw);
  const project = (point: Point) => [370 + x(point), 252 + z(point) * .49 - point[1] * .87];
  const projectFace = (points: Point[]) => points.map(point => project(point).join(',')).join(' ');
  const depth = (face: Face) => face.points.reduce((sum, point) => sum + z(point) + point[1] * .44, 0) / face.points.length;

  const faces = sigiriya ? [
    ...block(-235,-115,470,230,-36,-15,earth),
    ...block(-221,-100,190,200,-15,-3,['#526641','#29473e','#26424a']),
    ...block(-15,-89,226,177,-15,5,earth),
    ...block(4,-72,189,140,5,19,terracotta),
    ...block(26,-55,147,106,19,38,terracotta),
    ...block(51,-40,99,78,38,128,['#dfa27b','#a66555','#724b50']),
    ...block(62,-30,77,54,128,142,earth),
    ...block(69,-21,53,35,142,148,stone),
    ...[-72, 30].flatMap(offset => [-196, -109].flatMap(start => block(start,offset,55,45,-3,0,water))),
    ...block(-230,-8,264,16,-3,0,stone),
  ] : [
    ...block(-248,-92,496,184,-39,-22,earth),
    ...block(-220,-67,198,134,-22,Math.max(-21, waterState.reservoir * 18 - 22),water),
    ...block(-28,-75,70,25,-22,78,stone), ...block(-28,39,70,36,-22,78,stone),
    ...block(-28,-50,16,89,-22,69,stone),
    ...block(-11,-47,42,83,-22,Math.max(-21, waterState.chamber * 18 - 22),water),
    ...block(31,-47,13,24,-22,67,stone), ...block(31,16,13,23,-22,67,stone),
    ...block(44,-25,182,7,-17,4,stone), ...block(44,17,182,7,-17,4,stone),
    ...block(45,-17,180,34,-20,-17 + Math.min(15, discharge * 8) + .5,water),
    ...block(39,-21,8,42,gate * .33 - 17,gate * .33 + 11,terracotta),
  ];
  const land = project([-135,0,52]);
  const chamber = project([8,78,10]);
  const outlet = project([168,0,48]);
  const flowStart = project([51,-15 + discharge * 7,0]);
  const flowEnd = project([213,-15 + discharge * 7,0]);

  return <svg className="hydro-scene" viewBox="0 0 740 460" role="img" aria-label={sigiriya ? 'Rotating spatial model of Sigiriya and its pools' : 'Rotating spatial cutaway of a reservoir, Bisokotuwa chamber and sluice outlet'}>
    <defs><pattern id="terrain-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M 25 0 L 0 0 0 25" fill="none" stroke="#5ba89d" strokeOpacity=".16"/></pattern></defs><rect width="740" height="460" fill="url(#terrain-grid)"/>
    {faces.sort((a,b) => depth(a)-depth(b)).map((face, index) => <polygon key={index} points={projectFace(face.points)} fill={face.fill} stroke={face.stroke} strokeWidth="1" />)}
    {!sigiriya && <>
      {rainfall > 0 && Array.from({ length: Math.ceil(rainfall / 7) }, (_, index) => {
        const point = project([-190 + (index * 37) % 153, 70 + index % 4 * 12, -49 + (index * 49) % 103]);
        return <line key={index} className={paused ? '' : 'rain-streak'} x1={point[0]} y1={point[1]} x2={point[0] - 7} y2={point[1] + 20} stroke="#70dff1" strokeOpacity=".6" style={{ animationDelay:`${index * -.137}s` }} />;
      })}
      {discharge > .04 && <line className={paused ? '' : 'flow-line'} x1={flowStart[0]} y1={flowStart[1]} x2={flowEnd[0]} y2={flowEnd[1]} stroke="#b2fbff" strokeWidth="3" strokeDasharray="8 10" style={{ animationDuration:`${Math.max(.2, 1.25 - discharge * .48)}s` }} />}
      <text x={land[0]} y={land[1] + 25}>{t("WEWA")}</text><text x={chamber[0]} y={chamber[1] - 18}>{t("BISOKOTUWA")}</text><text x={outlet[0]} y={outlet[1] + 25}>{t("OUTLET")}</text>
    </>}
    {sigiriya && <text x="370" y="60">{t("SIGIRIYA · ROCK & WATER GARDENS")}</text>}
  </svg>;
}

export default function HydraulicExplorer() {
  const cue = useLabCue();
  const t = useTranslation();
  const reduce = useReducedMotion();
  const [sigiriya, setSigiriya] = useState(false);
  const [controls, setControls] = useState<WaterControls>(initialControls);
  const [waterState, setWaterState] = useState<WaterState>(initialWater);
  const [angle,setAngle] = useState(25);
  const [paused, setPaused] = useState(false);
  const drag = useRef<{ origin: number; angle: number } | null>(null);
  const { rainfall, gate } = controls;

  useEffect(() => {
    if (paused || sigiriya) return;
    const timer = window.setInterval(() => setWaterState(state => advanceWater(state, controls, .24)), 100);
    return () => window.clearInterval(timer);
  }, [controls, paused, sigiriya]);

  const stats = hydraulicStats(waterState, controls);

  return <div className="studio-panel">
    <div className="control-bar"><div className="segmented" role="group" aria-label={t("Spatial model")}><button aria-pressed={!sigiriya} onClick={() => { if (sigiriya) { setSigiriya(false); cue(); } }}>{t("Bisokotuwa")}</button><button aria-pressed={sigiriya} onClick={() => { if (!sigiriya) { setSigiriya(true); cue(); } }}>{t("Sigiriya gardens")}</button></div><button className="button quiet" onClick={() => { setControls(initialControls); setWaterState(initialWater); setAngle(25); setPaused(false); }}><RotateCcw size={16} />{t("Reset model")}</button></div>
    <div className="hydro-bento"><div><div className="hydro-window" onPointerDown={event => { drag.current = { origin: event.clientX, angle }; event.currentTarget.setPointerCapture(event.pointerId); }} onPointerMove={event => { if (drag.current) setAngle(Math.max(-62, Math.min(62, Math.round(drag.current.angle + (event.clientX - drag.current.origin) * .48)))); }} onLostPointerCapture={() => { drag.current = null; }}><HydraulicScene waterState={waterState} rainfall={rainfall} gate={gate} discharge={stats.discharge} angle={angle} sigiriya={sigiriya} paused={paused || !!reduce} /></div>
    <label className="range-field">{t("Camera angle ")}<output>{angle}°</output><input type="range" min="-62" max="62" value={angle} onChange={event => setAngle(+event.target.value)} /></label></div>
    {sigiriya ? <aside className="context-box"><h2>{t("Water gardens")}</h2><p>{t("Rotate the scene to follow the central axis from the formal pools toward the terraced slopes and summit. The model simplifies the geometry of the site.")}</p></aside> : <aside className="hydro-controls">
      <label className="range-field"><span><CloudRain size={16}/>{t(" Rainfall")}</span><output>{rainfall}{t(" mm/h")}</output><input type="range" min="0" max="130" value={rainfall} onChange={event => setControls({ ...controls, rainfall:+event.target.value })} /></label>
      <label className="range-field"><span><Waves size={16}/>{t(" Sluice opening")}</span><output>{gate}%</output><input type="range" min="0" max="100" value={gate} onChange={event => setControls({ ...controls, gate:+event.target.value })} /></label>
      <button className="button quiet" onClick={() => setPaused(!paused)}>{paused ? <Play size={16}/> : <Pause size={16}/>} {t(paused ? 'Run simulation' : 'Pause simulation')}</button>
      <dl className="stats"><div><dt><Droplet size={15}/>{t(" Reservoir depth")}</dt><dd>{waterState.reservoir.toFixed(2)}{t(" m")}</dd></div><div><dt><Gauge size={15}/>{t(" Pressure difference")}</dt><dd>{stats.pressure.toFixed(1)}{t(" kPa")}</dd></div><div><dt><Waves size={15}/>{t(" Outlet discharge")}</dt><dd>{stats.discharge.toFixed(2)}{t(" m³/s")}</dd></div></dl>
    </aside>}</div>
    <p className="note">{t("An accelerated teaching model. Reservoir storage responds to rainfall and spillway overflow, while flow through the chamber depends on the water-level difference and the gate opening.")}</p>
  </div>;
}
