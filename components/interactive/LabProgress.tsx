'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage, useTranslation } from '@/components/Locale';
import { exhibitions } from '@/data/heritageData';
import { labActivities } from '@/data/activities';
import { readCompletedActivities } from '@/lib/labProgress';

export default function LabProgress() {
  const language = useLanguage();
  const t = useTranslation();
  const [completed, setCompleted] = useState<number[]>([]);

  useEffect(() => {
    function refresh() {
      setCompleted(exhibitions.map(lab => readCompletedActivities(lab.id, labActivities[lab.id].length).length));
    }

    refresh();
    window.addEventListener('storage', refresh);
    window.addEventListener('pageshow', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);

  const total = exhibitions.reduce((sum, lab) => sum + labActivities[lab.id].length, 0);
  const done = completed.reduce((sum, count) => sum + count, 0);
  const startedLab = exhibitions.find(({ id }, index) => completed[index] > 0 && completed[index] < labActivities[id].length);
  const nextLab = startedLab ?? exhibitions.find(({ id }, index) => (completed[index] ?? 0) < labActivities[id].length);

  return (
    <section className="lab-progress context-box" aria-label={t('Lab progress')}>
      <div>
        <h2>{t('Lab progress')}</h2>
        <p className="mono">{done} / {total} {t('activities complete')}</p>
      </div>
      <progress value={done} max={total} aria-label={t('Activities completed')} />
      {nextLab && (
        <Link href={'/labs/' + nextLab.id} className="button quiet">
          {t(done > 0 ? 'Continue learning' : 'Start a lab')}: {nextLab.title[language]} <ArrowRight size={16} />
        </Link>
      )}
    </section>
  );
}
