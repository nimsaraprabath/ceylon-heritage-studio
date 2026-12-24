import { tr, type Localized } from './heritageData';

export type SimulationId = 'tank-cascade' | 'puppet-stage' | 'wax-resist';

export interface Simulation {
  id: SimulationId;
  title: Localized;
  description: string;
  color: string;
  activity: string;
  questions: readonly string[];
  story: string;
}

export const simulations = [
  { id:'tank-cascade', title:tr('Tank Cascade', 'වැව් එල්ලංගාව', 'குளத் தொடர்'), description:'Send a monsoon pulse through three connected Wewa reservoirs. Follow water storage, spill and delivery to the paddy field.', color:'#54e2bf', activity:'Run five dry days, record the field supply, and then repeat with a monsoon. Try two different gate openings during the same rain cycle.', questions:['Which tank responds first, and when does that change reach the field?', 'Can you keep water upstream while still delivering a steady flow to the field?'], story:'tank-cascades' },
  { id:'puppet-stage', title:tr('String Puppet Stage', 'නූල් රූකඩ වේදිකාව', 'நூற்பாவை அரங்கு'), description:'Animate a Rūkada Nātya-inspired puppet. Pull the strings, tune the damping and play back a short performance.', color:'#ffa877', activity:'Make a greeting using the left arm, a bow and a return to centre. Lower the damping and repeat the same movement.', questions:['Which movement looks deliberate even after the puppet oscillates?', 'How could a pause or a drum cue help the audience follow the character?'], story:'rukada-natya' },
  { id:'wax-resist', title:tr('Wax & Dye Workshop', 'ඉටි සහ සායම් වැඩමුළුව', 'மெழுகும் சாயமும்'), description:'Paint a resist mask, dip the cloth and lift the wax to reveal how batik keeps earlier colours through successive baths.', color:'#ec93ec', activity:'Protect a lotus shape before your first dip. Remove the wax, then protect a different shape before a second colour bath.', questions:['Which cells retained the original cloth colour?', 'How does changing the order of your two baths affect the result?'], story:'batik' },
] as const satisfies readonly Simulation[];
