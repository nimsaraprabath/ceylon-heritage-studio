import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import CultureCollection from '@/components/interactive/CultureCollection';
import { Text } from '@/components/Locale';
import PageIntro from '@/components/sections/PageIntro';

export const metadata = { title:'My Culture Items' };
export default function Page() {
  return <div className="wrap page-frame"><Link className="text-link back-link" href="/culture"><ArrowLeft size={16}/><Text> Sri Lankan Culture</Text></Link><PageIntro compact image="/images/culture-pottery.webp" kicker="Personal collection" title="My culture items" description="Keep your own descriptions, photos and short videos together in a local heritage catalogue."/><CultureCollection/></div>;
}
