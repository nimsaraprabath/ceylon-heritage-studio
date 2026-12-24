import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, FileImage, Flower2, Grid3X3, Lightbulb, Music2 } from 'lucide-react';
import PageIntro from '@/components/sections/PageIntro';

const tools = [
  { href:'/tools/lantern',name:'Lantern Studio',description:'Choose your paper colours and panel geometry, then see the lantern sway or download the design.', Icon:Lightbulb, color:'#f2a5df', image:'/images/theme-vesak.webp' },
  { href:'/tools/weave',name:'Weave Designer',description:'Build a Dumbara-inspired draft, edit the thread crossings and export a vector design.', Icon:Grid3X3, color:'#78e8c9', image:'/images/theme-dumbara.webp' },
  { href:'/culture/my-items',name:'Culture Item Studio',description:'Make a collection of your own photos, videos and descriptions.', Icon:FileImage, color:'#f8bd80', image:'/images/culture-pottery.webp' },
  { href:'/labs/rhythm',name:'Rhythm Studio',description:'Play two drum kits, edit original compositions and export a WAV recording.', Icon:Music2, color:'#ffad92', image:'/images/rhythm.webp' },
  { href:'/labs/craft',name:'Batik Pattern Lab',description:'Mix lotus and Liyawela motifs into downloadable vector art.', Icon:Flower2, color:'#bca2f3', image:'/images/craft.webp' },
];

export const metadata = { title:'Creative Tools' };
export default function Page() {
  return <div className="wrap page-frame">
    <PageIntro image="/images/theme-dumbara.webp" kicker="Make, record and remix" title="Creative Tools" description="Use the studio to explore Sri Lankan craft, sound, and storytelling through your own designs." />
    <div className="tools-grid">
      {tools.map(({ href, name, description, Icon, color, image }) => <Link key={href} href={href} className="lab-card directory-card" style={{ '--accent': color } as React.CSSProperties}>
        <div className="card-image"><Image src={image} alt="" fill sizes="(max-width: 550px) 92vw, (max-width: 800px) 46vw, 33vw" /><span className="card-icon"><Icon size={19} aria-hidden="true" /></span></div>
        <div className="directory-card-body"><h2>{name}</h2><p>{description}</p><span className="text-link">Open tool <ArrowUpRight size={16} aria-hidden="true" /></span></div>
      </Link>)}
    </div>
  </div>;
}
