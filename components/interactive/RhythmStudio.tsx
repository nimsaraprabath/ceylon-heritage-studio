'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioLines, Download, Play, RotateCcw, Square } from 'lucide-react';
import { formatMessage, useTranslation } from '@/components/Locale';
import { emptyPattern, instruments, steps, strokeControls, type Drum, type RhythmTrack, type Stroke } from '@/data/rhythms';
import { DrumSynth } from '@/lib/audioSynth';

const defaultTrack = instruments.geta.tracks[0];

export default function RhythmStudio() {
  const t = useTranslation();
  const [drum, setDrum] = useState<Drum>('geta');
  const [trackId, setTrackId] = useState(defaultTrack.id);
  const [preset, setPreset] = useState(defaultTrack.id);
  const [pattern, setPattern] = useState(defaultTrack.pattern);
  const [tempo, setTempo] = useState(defaultTrack.tempo);
  const instrument = instruments[drum];
  const practiceTrack = instrument.tracks.find(track => track.id === trackId) ?? instrument.tracks[0];
  const previewSource = '/media/drums/' + drum + '-' + practiceTrack.id + '.wav';
  const [playing, setPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [active, setActive] = useState<Stroke>();
  const [error, setError] = useState('');
  const synth = useRef<DrumSynth | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const preview = useRef<HTMLAudioElement>(null);
  const sequence = useRef({ drum, tempo, pattern });
  const pulse = useRef<number | undefined>(undefined);
  const mounted = useRef(false);
  const starting = useRef(false);
  useEffect(() => { sequence.current = { drum, tempo, pattern }; }, [drum, tempo, pattern]);

  const unlock = useCallback(async () => {
    try {
      synth.current ??= new DrumSynth();
      await synth.current.resume();
      if (mounted.current) setError('');
      return synth.current;
    } catch {
      if (mounted.current) setError('Audio could not start. Check your browser audio settings and try again.');
      return null;
    }
  }, []);

  const hit = useCallback(async (stroke: Stroke) => {
    const instrument = await unlock();
    if (!instrument || !mounted.current) return;
    instrument.hit(sequence.current.drum, stroke);
    setActive(stroke);
    window.clearTimeout(pulse.current);
    pulse.current = window.setTimeout(() => setActive(undefined), 145);
  }, [unlock]);

  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      const target = event.target;
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName)))) return;
      const sound = strokeControls.find(item => item.key.toLowerCase() === event.key.toLowerCase());
      if (sound) void hit(sound.id);
    }
    window.addEventListener('keydown', keyboard);
    return () => window.removeEventListener('keydown', keyboard);
  }, [hit]);

  useEffect(() => {
    mounted.current = true;
    const element = canvas.current;
    const ctx = element?.getContext('2d');
    const samples = new Uint8Array(1024);
    let frame = 0;
    function draw() {
      if (!ctx || !element) return;
      const { width, height } = element;
      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      synth.current?.analyser.getByteTimeDomainData(samples);
      for (let index = 0; index < samples.length; index += 3) {
        const y = synth.current ? samples[index] / 255 * height : height / 2;
        const x = index / (samples.length - 1) * width;
        if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#f3bd6c';
      ctx.stroke();
      frame = requestAnimationFrame(draw);
    }
    draw();
    return () => {
      mounted.current = false;
      cancelAnimationFrame(frame);
      window.clearTimeout(pulse.current);
      const audio = synth.current;
      synth.current = null;
      if (audio) void audio.close().catch(() => {});
    };
  }, []);

  useEffect(() => {
    const audio = synth.current;
    if (!playing || !audio) return;
    const clock = audio.context;
    let nextTime = clock.currentTime + .06;
    let nextStep = 0;
    const pending = new Set<number>();
    function schedule() {
      if (!audio) return;
      if (nextTime < clock.currentTime - .15) nextTime = clock.currentTime + .03;
      while (nextTime < clock.currentTime + .10) {
        const beat = nextStep;
        const { drum, tempo, pattern } = sequence.current;
        for (const sound of strokeControls) {
          if (pattern[sound.id].includes(beat)) audio.hit(drum, sound.id, nextTime, beat % 4 === 0 ? .95 : .73, true);
        }
        const timer = window.setTimeout(() => { setCurrentStep(beat); pending.delete(timer); }, Math.max(0, (nextTime - clock.currentTime) * 1000));
        pending.add(timer);
        nextTime += 60 / tempo / 4;
        nextStep = (beat + 1) % steps.length;
      }
    }
    schedule();
    const timer = window.setInterval(schedule, 25);
    return () => {
      window.clearInterval(timer);
      pending.forEach(value => window.clearTimeout(value));
      if (clock.state !== 'closed') audio.cancelFuture();
    };
  }, [playing]);

  async function togglePlayback() {
    if (playing) { setPlaying(false); setCurrentStep(-1); return; }
    if (starting.current) return;
    starting.current = true;
    const instrument = await unlock();
    starting.current = false;
    if (instrument && mounted.current) {
      preview.current?.pause();
      setPlaying(true);
    }
  }

  function loadTrack(track: RhythmTrack) {
    setTrackId(track.id);
    setPreset(track.id);
    setPattern(track.pattern);
    setTempo(track.tempo);
  }

  function selectDrum(nextDrum: Drum) {
    if (drum === nextDrum) return;
    setDrum(nextDrum);
    loadTrack(instruments[nextDrum].tracks[0]);
  }

  function clearPattern() {
    setPreset('empty');
    setPattern(emptyPattern);
  }

  return (
    <div className="studio-panel">
      <div className="control-bar">
        <div className="segmented" role="group" aria-label={t('Drum')}>
          <button aria-pressed={drum === 'geta'} onClick={() => selectDrum('geta')}>{t(instruments.geta.name)}</button>
          <button aria-pressed={drum === 'yak'} onClick={() => selectDrum('yak')}>{t(instruments.yak.name)}</button>
        </div>
        <div className="mono lab-category"><AudioLines size={15} />{t(' Web Audio synthesizer')}</div>
      </div>
      <div className={'drum-profile drum-' + drum}>
        <div><p className="mono lab-category">{t(instrument.tradition)}</p><h2>{t(instrument.name)}</h2><p>{t(instrument.description)}</p></div>
        <div className="drum-head" aria-hidden="true"><span /><span /><span /></div>
      </div>
      <div className="wave"><canvas ref={canvas} width="1024" height="152" aria-label={t('Live waveform')} role="img" /></div>
      <div className="drum-pads">
        {strokeControls.map(sound => (
          <button key={sound.id} className={'drum-pad ' + (active === sound.id ? 'struck' : '')}
            onClick={() => void hit(sound.id)} aria-keyshortcuts={sound.key}>
            <kbd>{sound.key}</kbd><strong>{t(sound.name)}</strong><span>{t(instrument.labels[sound.id])}</span>
          </button>
        ))}
      </div>
      <div className="sequence-header">
        <h2>{t('Rhythm Sequencer')}</h2>
        <div className="control-bar">
          <select aria-label={t('Rhythm preset')} value={preset} onChange={event => {
            const track = instrument.tracks.find(item => item.id === event.target.value);
            if (track) loadTrack(track);
            else clearPattern();
          }}>
            <option value="custom" disabled>{t('Custom pattern')}</option>
            {instrument.tracks.map(track => <option key={track.id} value={track.id}>{t(track.name)}</option>)}
            <option value="empty">{t('Empty pattern')}</option>
          </select>
          <button className="button quiet" onClick={clearPattern}><RotateCcw size={17} />{t('Clear pattern')}</button>
        </div>
      </div>
      <div className="track-grid" role="group" aria-label={formatMessage(t('{name} tracks'), { name: t(instrument.name) })}>
        {instrument.tracks.map(track => (
          <button key={track.id} aria-pressed={preset === track.id} onClick={() => loadTrack(track)}>
            <span className="mono">{track.tempo} BPM</span><strong>{t(track.name)}</strong><small>{t(track.description)}</small>
          </button>
        ))}
      </div>
      <div className="track-preview">
        <span><strong>{t('Listen to the original pattern')}</strong><small>{t(practiceTrack.name)} · {practiceTrack.tempo} BPM</small></span>
        <audio ref={preview} key={previewSource} aria-label={formatMessage(t('{name} preview'), { name: t(practiceTrack.name) })}
          controls preload="none" src={previewSource} onPlay={() => { setPlaying(false); setCurrentStep(-1); }} />
      </div>
      <div className="sequence-grid">
        {strokeControls.map(({ id, name }) => (
          <div className="sequence-row" key={id}>
            <span>{t(name)}</span>
            {steps.map(step => (
              <button key={step} aria-label={formatMessage(t('{name} step {step}'), { name: t(name), step: step + 1 })}
                aria-pressed={pattern[id].includes(step)}
                className={(step % 4 === 0 ? 'downbeat' : '') + ' ' + (step === currentStep ? 'playing-step' : '')}
                onClick={() => {
                  setPreset('custom');
                  setPattern(previous => ({
                    ...previous,
                    [id]: previous[id].includes(step) ? previous[id].filter(value => value !== step) : [...previous[id], step],
                  }));
                }} />
            ))}
          </div>
        ))}
      </div>
      <div className="control-bar sequence-controls">
        <button className="button primary" onClick={() => void togglePlayback()}>
          {playing ? <Square size={16} /> : <Play size={16} />}{t(playing ? 'Stop loop' : 'Play loop')}
        </button>
        <a className="button quiet" href={previewSource} download><Download size={16} />{t('Download practice WAV')}</a>
        <label className="range-field">
          {t('Tempo ')}<output>{tempo} BPM</output>
          <input type="range" min="50" max="170" value={tempo} onChange={event => {
            setTempo(+event.target.value);
            setPreset('custom');
          }} />
        </label>
      </div>
      {error && <p role="alert" className="note">{t(error)}</p>}
      <p className="note">{t('Play the pads with touch, mouse or A, S, D, F and G. The drum sounds are synthesized approximations.')}</p>
    </div>
  );
}
