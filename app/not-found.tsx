import { Text } from '@/components/Locale';
import Link from 'next/link';
import PageIntro from '@/components/sections/PageIntro';

export default function NotFound() {
  return <div className="wrap page-frame"><PageIntro compact image="/images/theme-ceylon.webp" title="Page not found" description="Continue your visit in the heritage archive." actions={<Link className="button primary" href="/archive"><Text>{"Browse the Archive"}</Text></Link>} /></div>;
}
