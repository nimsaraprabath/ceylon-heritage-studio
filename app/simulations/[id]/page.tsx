import { notFound } from 'next/navigation';
import { simulations } from '@/data/simulations';
import { SimulationFrame } from '@/components/sections/SimulationPages';
import CascadeLab from '@/components/interactive/CascadeLab';
import PuppetStage from '@/components/interactive/PuppetStage';
import WaxResist from '@/components/interactive/WaxResist';

const components = { 'tank-cascade':CascadeLab,'puppet-stage':PuppetStage,'wax-resist':WaxResist };
type Params = { params: Promise<{ id:string }> };

export const dynamicParams = false;
export function generateStaticParams() { return simulations.map(({id}) => ({id})); }

export async function generateMetadata({params}: Params) {
  const { id } = await params;
  const match = simulations.find(item => item.id === id);
  return match ? { title:match.title.en, description:match.description } : {};
}

export default async function Page({ params }:Params) {
  const { id } = await params;
  const match = simulations.find(item => item.id === id);
  if (!match) notFound();
  const Component = components[match.id];
  return <SimulationFrame simulation={match}><Component/></SimulationFrame>;
}
