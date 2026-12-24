import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Text } from '@/components/Locale';
import PageIntro from '@/components/sections/PageIntro';
import LanternStudio from '@/components/interactive/LanternStudio';

export const metadata: Metadata = { title: "Lantern Studio" };

export default function ToolPage() {
  return (
    <div className="wrap page-frame">
      <Link href="/tools" className="text-link back-link"><ArrowLeft size={16} /><Text> Creative tools</Text></Link>
      <PageIntro compact image="/images/theme-vesak.webp" kicker="Vesak lantern design" title="Lantern Studio" description="Make a lighted paper lantern and explore the symmetry of your folded design." />
      <LanternStudio />
      <div className="related">
        <h2><Text>See a lantern in motion</Text></h2>
        <Link className="text-link" href="/culture#culture-films"><Text>Watch Lanterns in the Night</Text></Link>
      </div>
    </div>
  );
}
