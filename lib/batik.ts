export type DyePalette = 'natural' | 'neon' | 'coastal';
export type Motif = 'lotus' | 'liyawela' | 'mixed';

export interface BatikParameters {
  symmetry: number;
  density: number;
  palette: DyePalette;
  motif: Motif;
  seed: number;
}

export const palettes: Record<DyePalette, { name: string; colors: readonly [string, string, string, string, string] }> = {
  natural: { name:'Natural dye', colors:['#261023','#963b45','#e67069','#ffc783','#ffebc2'] },
  neon: { name:'Neon cyber', colors:['#100731','#7736d8','#f744b0','#36ebed','#e7efff'] },
  coastal: { name:'Coastal indigo', colors:['#08252f','#196a69','#51b89f','#faca66','#f8eed0'] },
};

export function applyPrompt(prompt: string, current: BatikParameters): BatikParameters {
  const input = prompt.toLowerCase().trim();
  const seed = Array.from(input).reduce((hash, character) => (Math.imul(hash, 31) + character.codePointAt(0)!) >>> 0, 2166136261);
  const explicitSymmetry = input.match(/\b(1[0-2]|[4-9])\b\s*(?:-?\s*(?:fold|petals?|spokes?)\b)/)?.[1];
  const palette = /neon|cyber|violet|electric/.test(input) ? 'neon' : /ocean|coast|indigo|teal/.test(input) ? 'coastal' : /earth|natural|traditional|terracotta/.test(input) ? 'natural' : current.palette;
  const lotus = /lotus|petal|නෙළුම්|தாமரை/.test(input);
  const vine = /vine|liyawela|ලියවැල්|கொடி/.test(input);
  const motif = lotus && vine ? 'mixed' : lotus ? 'lotus' : vine ? 'liyawela' : current.motif;
  const density = /intricate|dense|detailed/.test(input) ? 5 : /simple|minimal|sparse/.test(input) ? 2 : current.density;
  return { symmetry: explicitSymmetry ? +explicitSymmetry : current.symmetry, palette, motif, density, seed };
}

export function drawBatik({ symmetry, density, palette, motif, seed }: BatikParameters) {
  const [ground, middle, bright, detail, cream] = palettes[palette].colors;
  const variation = seed % 37;
  const lotus = (radius: number, fill: string) => `<path d="M0 0Q${-radius * .45} ${-radius * .56} 0 ${-radius}Q${radius * .45} ${-radius * .56} 0 0Z" fill="${fill}" stroke="${detail}" stroke-width="1.2"/><path d="M0 ${-radius * .14}Q${radius * .09} ${-radius * .60} 0 ${-radius * .84}" fill="none" stroke="${cream}" stroke-width=".9"/>`;
  const orbit = Array.from({ length: symmetry }, (_, index) => {
    const rotation = index * 360 / symmetry;
    const petals = motif === 'liyawela' ? '' : lotus(84 + variation, index % 2 ? middle : bright);
    const vines = motif === 'lotus' ? '' : `<path d="M0 -24C-43 -65 46 -87 12 -131S-49 -149 -45 -111C-43 -87 -16 -94 -23 -107" fill="none" stroke="${detail}" stroke-width="2.2"/><path d="M8 -88Q-30 -96 -7 -119Q15 -112 8 -88M-17 -137Q-46 -154 -23 -175Q-2 -168 -17 -137" fill="${middle}" stroke="${bright}"/>`;
    const details = Array.from({ length: density }, (_, dot) => `<circle cx="${(dot % 2 ? 1 : -1) * (3 + dot * 3)}" cy="${-112 - dot * 12}" r="${1.25 + (dot % 3) * .55}" fill="${dot % 2 ? cream : detail}"/>`).join('');
    return `<g transform="rotate(${rotation})">${petals}${vines}${details}<g transform="translate(0 -178) scale(.24)">${lotus(110, middle)}</g><circle cy="-216" r="2.5" fill="${detail}"/></g>`;
  }).join('');
  const borders = Array.from({ length: 4 }, (_, index) => `<g transform="translate(256 256) rotate(${index * 90})"><path d="M-228 -224Q-180 -180 -138 -224T-46 -224T46 -224T138 -224T228 -224" fill="none" stroke="${middle}" stroke-width="2" stroke-dasharray="4 3"/><path d="M-226 -224Q-163 -224 -224 -163Q-217 -204 -226 -224" fill="${bright}" stroke="${detail}"/><circle cx="-225" cy="-225" r="4" fill="${cream}"/></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Procedurally generated batik pattern"><rect width="512" height="512" fill="${ground}"/><rect x="17" y="17" width="478" height="478" rx="9" fill="none" stroke="${detail}" stroke-width="2"/><rect x="24" y="24" width="464" height="464" rx="5" fill="none" stroke="${middle}"/>${borders}<g transform="translate(256 256) rotate(${variation})"><circle r="211" fill="none" stroke="${middle}" stroke-width="2" stroke-dasharray="2 5"/><circle r="156" fill="none" stroke="${middle}" opacity=".7"/><circle r="105" fill="none" stroke="${middle}" stroke-dasharray="2 4"/>${orbit}<circle r="30" fill="${middle}" stroke="${bright}"/><circle r="19" fill="${ground}" stroke="${detail}" stroke-dasharray="2 2"/><circle r="8" fill="${bright}" stroke="${cream}"/></g></svg>`;
}
