const font = '28px "Noto Sans Sinhala"';
const sampleHeight = 48;
const resolution = 24;

interface WordCell { text: string; start: number; width: number }
interface Recognition { text: string; end: number }

function glyphFingerprint(context: CanvasRenderingContext2D, start: number, width: number) {
  const { data } = context.getImageData(start, 0, width, sampleHeight);
  const bins = new Float32Array(resolution * resolution);
  let left = width, right = 0, top = sampleHeight, bottom = 0;
  for (let y = 0; y < sampleHeight; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < 110) continue;
      left = Math.min(left, x); right = Math.max(right, x);
      top = Math.min(top, y); bottom = Math.max(bottom, y);
    }
  }
  for (let y = top; y <= bottom; y++) {
    for (let x = left; x <= right; x++) {
      const col = Math.floor((x - left) * resolution / (right - left + 1));
      const row = Math.floor((y - top) * resolution / (bottom - top + 1));
      bins[row * resolution + col] += data[(y * width + x) * 4 + 3] / 255;
    }
  }
  const total = bins.reduce((sum, item) => sum + item, 0) || 1;
  return bins.map(item => item / total);
}

export function recognizeFacsimile(canvas: HTMLCanvasElement, line: string, vocabulary: readonly string[]): Recognition[] {
  const context = canvas.getContext('2d', { willReadFrequently:true });
  const template = document.createElement('canvas');
  const reference = template.getContext('2d', { willReadFrequently:true });
  if (!context || !reference) return [];
  context.font = font;
  const words: WordCell[] = [];
  let cursor = 0;
  for (const text of line.split(/\s+/)) {
    const width = Math.ceil(context.measureText(text).width) + 14;
    words.push({ text, start:cursor, width });
    cursor += width;
  }

  function ink(target: CanvasRenderingContext2D, word: string, x: number) {
    target.font = font;
    target.textBaseline = 'alphabetic';
    target.fillStyle = '#41251d';
    target.fillText(word, x + 7, 34);
  }

  template.height = sampleHeight;
  const templates = [...new Set(vocabulary.flatMap(sentence => sentence.split(/\s+/)))].map(text => {
    reference.font = font;
    template.width = Math.ceil(reference.measureText(text).width) + 14;
    ink(reference, text, 0);
    return { text, bins:glyphFingerprint(reference, 0, template.width) };
  });
  canvas.width = cursor;
  canvas.height = sampleHeight;
  for (const word of words) ink(context, word.text, word.start);

  return words.map(({ start, width }) => {
    const measured = glyphFingerprint(context, start, width);
    let distance = Infinity;
    let recognized = '';
    for (const candidate of templates) {
      const error = measured.reduce((sum, bin, index) => sum + Math.abs(bin - candidate.bins[index]), 0);
      if (error < distance) { distance = error; recognized = candidate.text; }
    }
    return { text:recognized, end:100 * (start + width) / cursor };
  });
}
