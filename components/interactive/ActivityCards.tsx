'use client';

import { useTranslation } from '@/components/Locale';

import { useEffect, useState } from 'react';
import { Check, ClipboardList } from 'lucide-react';
import type { Activity } from '@/data/activities';
import { activityStorageKey, readCompletedActivities } from '@/lib/labProgress';
import { useLabCue } from './LabSound';

export default function ActivityCards({ id, activities }: { id:string; activities:readonly Activity[] }) {
  const t = useTranslation();
  const cue = useLabCue();
  const storage = activityStorageKey(id);
  const [completed, setCompleted] = useState<number[]>([]);

  useEffect(() => {
    setCompleted(readCompletedActivities(id, activities.length));
  }, [id, activities.length]);

  function mark(index: number) {
    const wasCompleted = completed.includes(index);
    const next = wasCompleted ? completed.filter(value => value !== index) : [...completed, index];
    if (!wasCompleted) cue();
    setCompleted(next);
    try { localStorage.setItem(storage, JSON.stringify(next)); } catch { /* The current visit still tracks completion. */ }
  }

  return <section className="activity-section"><div className="section-heading"><div><p className="mono eyebrow"><ClipboardList size={15}/>{t(" Try it yourself")}</p><h2>{t("Student activities")}</h2></div><p className="mono activity-status" role="status">{completed.length} / {activities.length}{t(" complete")}</p></div>
    <div className="activity-grid">{activities.map(({title,instruction,reflection}, index) => <article key={title} className="context-box activity-card"><h3>{t(title)}</h3><p>{t(instruction)}</p><details><summary>{t("Reflect on the result")}</summary><p>{t(reflection)}</p></details><button className="button quiet" aria-pressed={completed.includes(index)} onClick={() => mark(index)}><Check size={16}/>{t(completed.includes(index) ? 'Completed' : 'Mark complete')}</button></article>)}</div>
  </section>;
}
