import type { CSSProperties } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import { Text } from '@/components/Locale';
import PageIntro from '@/components/sections/PageIntro';
import { archiveExtensions } from '@/data/activities';
import { artifacts, exhibitions } from '@/data/heritageData';

const storyImages: Partial<Record<string, string>> = {
  anuradhapura: '/images/theme-anuradhapura.webp',
  batik: '/images/craft.webp',
  bisokotuwa: '/images/architecture.webp',
  dambulla: '/images/story-dambulla.webp',
  dumbara: '/images/story-dumbara.webp',
  'galle-fort': '/images/story-galle.webp',
  'geta-bera': '/images/rhythm.webp',
  inscriptions: '/images/story-inscriptions.webp',
  'kandyan-dance': '/images/story-dance.webp',
  'mask-carving': '/images/story-masks.webp',
  'ola-leaf': '/images/language.webp',
  polonnaruwa: '/images/story-polonnaruwa.webp',
  'rukada-natya': '/images/story-puppets.webp',
  sigiriya: '/images/sigiriya.webp',
  'tank-cascades': '/images/simulation-tank-cascade.webp',
};

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return artifacts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const artifact = artifacts.find(item => item.slug === slug);
  return artifact ? { title: artifact.title, description: artifact.subtitle } : {};
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const artifact = artifacts.find(item => item.slug === slug);
  if (!artifact) notFound();

  const lab = exhibitions.find(item => item.id === artifact.category)!;
  const related = artifacts.filter(item => item.category === artifact.category && item.slug !== slug);
  const extensions = archiveExtensions[slug];

  return (
    <div className="wrap page-frame" style={{ '--accent': lab.color } as CSSProperties}>
      <Link className="text-link back-link" href="/archive"><ArrowLeft size={15} /><Text>Heritage Archive</Text></Link>
      <PageIntro compact image={storyImages[slug]} kicker={lab.category.en}
        title={artifact.title} description={artifact.subtitle} />
      <div className="article-grid">
        <article className="studio-panel prose">
          <h2><Text>Cultural context</Text></h2>
          <p><Text>{artifact.context}</Text></p>
          {artifact.source && (
            <p><a className="text-link" href={artifact.source.url}><Text>{artifact.source.label}</Text><ArrowUpRight size={15} /></a></p>
          )}
        </article>
        <aside className="context-box prose">
          <p className="mono lab-category"><Sparkles size={17} /><Text> Student activity</Text></p>
          <h2><Text>Try it in the studio</Text></h2>
          <p><Text>{artifact.activity}</Text></p>
          <Link className="button primary" href={'/labs/' + lab.id}><Text>{lab.title.en}</Text></Link>
        </aside>
      </div>
      {extensions && (
        <section className="context-box prose archive-activity">
          <h2><Text>Take the activity further</Text></h2>
          <ul>{extensions.map(activity => <li key={activity}><Text>{activity}</Text></li>)}</ul>
        </section>
      )}
      <section className="related">
        <h2><Text>Related stories</Text></h2>
        <div className="related-list">
          {related.map(item => (
            <Link key={item.slug} href={'/archive/' + item.slug}><Text>{item.title}</Text><ArrowUpRight size={16} /></Link>
          ))}
        </div>
      </section>
    </div>
  );
}
