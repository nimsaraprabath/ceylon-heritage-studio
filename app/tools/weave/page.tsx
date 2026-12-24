import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Text } from '@/components/Locale';
import PageIntro from '@/components/sections/PageIntro';
import WeaveDesigner from '@/components/interactive/WeaveDesigner';

export const metadata: Metadata = { title: "Weave Designer" };

export default function ToolPage() {
  return (
    <div className="wrap page-frame">
      <Link href="/tools" className="text-link back-link"><ArrowLeft size={16} /><Text> Creative tools</Text></Link>
      <PageIntro compact image="/images/theme-dumbara.webp" kicker="Dumbara-inspired thread patterns" title="Weave Designer" description="Explore how the order of vertical and horizontal threads changes what you see on a woven surface." />
      <WeaveDesigner />
      <div className="related">
        <h2><Text>Read about the traditional craft</Text></h2>
        <Link className="text-link" href="/archive/dumbara"><Text>Dumbara Ratā Kalāla</Text></Link>
      </div>
    </div>
  );
}
