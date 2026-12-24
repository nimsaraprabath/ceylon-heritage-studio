import { notFound } from 'next/navigation';
import { exhibitions } from '@/data/heritageData';
import { LabFrame } from '@/components/sections/Pages';
import RhythmStudio from '@/components/interactive/RhythmStudio';
import OlaDecoder from '@/components/interactive/OlaDecoder';
import HydraulicExplorer from '@/components/interactive/HydraulicExplorer';
import BatikLab from '@/components/interactive/BatikLab';

const tools = { rhythm:RhythmStudio, language:OlaDecoder, architecture:HydraulicExplorer, craft:BatikLab };
type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return exhibitions.map(({ id }) => ({ id })); }
export async function generateMetadata({ params }: Params) {
  const { id } = await params;
  const match = exhibitions.find(item => item.id === id);
  return match ? { title:match.title.en, description:match.summary.en } : {};
}

export default async function Page({ params }: Params) {
  const { id } = await params;
  const lab = exhibitions.find(item => item.id === id);
  if (!lab) notFound();
  const Tool = tools[lab.id];
  return <LabFrame lab={lab}><Tool /></LabFrame>;
}
