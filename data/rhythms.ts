export type Drum = 'geta' | 'yak';
export type Stroke = 'dom' | 'tak' | 'jith' | 'mute' | 'accent';
export type Pattern = Readonly<Record<Stroke, readonly number[]>>;

export interface DrumHit {
  frequency: number;
  decay: number;
  noiseLevel: number;
  filter: number;
  bend: number;
  modes: readonly number[];
}

export interface RhythmTrack {
  id: string;
  name: string;
  description: string;
  tempo: number;
  pattern: Pattern;
}

export interface DrumInstrument {
  name: string;
  tradition: string;
  description: string;
  strokes: Record<Stroke, DrumHit>;
  labels: Record<Stroke, string>;
  tracks: readonly RhythmTrack[];
}

export const strokeControls = [
  { id:'dom', name:'Dom', key:'A' }, { id:'tak', name:'Tak', key:'S' }, { id:'jith', name:'Jith', key:'D' },
  { id:'mute', name:'Muted', key:'F' }, { id:'accent', name:'Accent', key:'G' },
] as const;
export const steps = Array.from({ length:16 }, (_,index) => index);
export const emptyPattern: Pattern = { dom:[],tak:[],jith:[],mute:[],accent:[] };

export const instruments: Record<Drum, DrumInstrument> = {
  geta: {
    name:'Geta Bera', tradition:'Kandyan · Up-country tradition',
    description:'A double-headed drum used in Kandyan dance. Its rounded body tapers toward the ends. In this model, a ringing low head contrasts with a bright, short answering stroke.',
    labels:{ dom:'Open bass',tak:'Bright treble',jith:'Dry edge',mute:'Damped bass',accent:'Two-head accent' },
    strokes:{
      dom:{ frequency:112,decay:.31,noiseLevel:.10,filter:455,bend:1.28,modes:[1,1.61,2.23] },
      tak:{ frequency:248,decay:.125,noiseLevel:.30,filter:2700,bend:1.38,modes:[1,1.79,2.67] },
      jith:{ frequency:374,decay:.066,noiseLevel:.38,filter:3940,bend:1.12,modes:[1,2.19] },
      mute:{ frequency:141,decay:.07,noiseLevel:.16,filter:910,bend:1.18,modes:[1,1.42] },
      accent:{ frequency:126,decay:.27,noiseLevel:.47,filter:2880,bend:1.52,modes:[1,1.68,3.54] },
    },
    tracks:[
      { id:'gajaga',name:'Gajaga Vannama study',description:'An elephant-inspired exercise. Heavy downbeats give the bright replies something to push against.',tempo:94,pattern:{dom:[0,4,6,8,12],tak:[2,5,10,13,15],jith:[7,11],mute:[3,14],accent:[0,8]} },
      { id:'mayura',name:'Mayura Vannama study',description:'A peacock-inspired exercise with lighter treble replies and pauses for a gesture.',tempo:106,pattern:{dom:[0,6,8,14],tak:[2,4,7,10,12,15],jith:[3,11],mute:[5,13],accent:[8]} },
      { id:'highland',name:'Highland call and response',description:'Practise answering a grounded bass phrase with a short treble figure.',tempo:118,pattern:{dom:[0,3,6,8],tak:[9,11,12,15],jith:[5,13],mute:[7,10,14],accent:[0,12]} },
    ],
  },
  yak: {
    name:'Yak Bera', tradition:'Low-country performance',
    description:'A long double-headed drum heard in low-country traditions, including ritual performance. Its studio voice has a deeper bass, a longer tail and a dry upper edge.',
    labels:{ dom:'Deep open bass',tak:'Clipped slap',jith:'Dry edge strike',mute:'Closed tap',accent:'Low-head accent' },
    strokes:{
      dom:{ frequency:76,decay:.46,noiseLevel:.17,filter:360,bend:1.58,modes:[1,1.37,2.02] },
      tak:{ frequency:187,decay:.105,noiseLevel:.42,filter:2030,bend:1.65,modes:[1,1.53,2.78] },
      jith:{ frequency:285,decay:.085,noiseLevel:.51,filter:2850,bend:1.25,modes:[1,1.89,3.1] },
      mute:{ frequency:108,decay:.064,noiseLevel:.24,filter:680,bend:1.19,modes:[1,1.6] },
      accent:{ frequency:84,decay:.365,noiseLevel:.52,filter:1740,bend:1.7,modes:[1,1.31,3.21] },
    },
    tracks:[
      { id:'coastal',name:'Coastal pulse',description:'Hold a slow bass pulse while dry edge hits answer in the gaps.',tempo:86,pattern:{dom:[0,3,8,10,12],tak:[5,7,13,15],jith:[1,6,9],mute:[4,11],accent:[0,12]} },
      { id:'echo',name:'Low-country echo',description:'A two-phrase practice loop. The second phrase has more muted taps and a delayed closing accent.',tempo:102,pattern:{dom:[0,4,8,12],tak:[2,7,10],jith:[3,11,14],mute:[5,9,13],accent:[1,15]} },
      { id:'night',name:'Night procession study',description:'Steady open strokes frame a syncopated middle phrase in this original composition.',tempo:113,pattern:{dom:[0,4,8,12,15],tak:[3,6,10,14],jith:[2,9,13],mute:[5,7,11],accent:[0,8]} },
    ],
  },
};
