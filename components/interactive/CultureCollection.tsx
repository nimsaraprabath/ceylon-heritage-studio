'use client';

import { formatMessage, useTranslation } from '@/components/Locale';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { FileImage, Film, MapPin, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { categories, loadCultureItems, maxMediaBytes, mediaKind, removeCultureItem, saveCultureItem, type CultureItem, type CultureMedia } from '@/lib/cultureCollection';

type Draft = Omit<CultureItem,'updatedAt'>;
const blank = (): Draft => ({ id:'',title:'',description:'',location:'',media:[],category:'Craft' });
const allowed = 'image/jpeg,image/png,image/webp,image/gif,image/avif,video/mp4,video/webm,video/ogg';

function Media({ media }: { media:CultureMedia }) {
  const [url,setUrl] = useState('');
  useEffect(() => {
    const object = URL.createObjectURL(media.file);
    setUrl(object);
    return () => URL.revokeObjectURL(object);
  },[media.file]);
  if (!url) return null;
  return <figure className="personal-media">{media.kind === 'photo' ? <img src={url} alt={media.caption || media.name} /> : <video src={url} controls playsInline preload="metadata" aria-label={media.caption || media.name}/>}{media.caption && <figcaption>{media.caption}</figcaption>}</figure>;
}

export default function CultureCollection() {
  const t = useTranslation();
  const [items,setItems] = useState<CultureItem[]>([]);
  const [draft,setDraft] = useState<Draft>(blank);
  const [loaded,setLoaded] = useState(false);
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [messageItem, setMessageItem] = useState('');
  const [error,setError] = useState('');
  const [removing,setRemoving] = useState<string>();
  const editor = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let current = true;
    void loadCultureItems().then(data => { if (current) { setItems(data); setLoaded(true); } }, () => { if (current) setError('This browser could not open the collection storage.'); });
    return () => { current = false; };
  },[]);

  function attach(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (!files.length) return;
    setMessage('');
    setError('');
    let total = draft.media.reduce((sum,media) => sum + media.file.size,0);
    const attachments: CultureMedia[] = [];
    for (const file of files) {
      const kind = mediaKind(file.type);
      if (!kind) { setError('Choose a JPG, PNG, WebP, GIF, AVIF, MP4, WebM or Ogg file.'); continue; }
      if (draft.media.length + attachments.length >= 4 || total + file.size > maxMediaBytes) { setError('An entry can hold four files, up to 30 MB in total.'); continue; }
      total += file.size;
      attachments.push({ id:crypto.randomUUID(),file,name:file.name,kind,caption:'' });
    }
    setDraft(current => ({ ...current,media:[...current.media,...attachments] }));
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!loaded || busy) return;
    const title = draft.title.trim(), description = draft.description.trim();
    setMessage('');
    if (!title || !description) { setError('Add a title and a short description.'); return; }
    setError(''); setBusy(true);
    const item = { ...draft,id:draft.id || crypto.randomUUID(),title,description,location:draft.location.trim(),updatedAt:Date.now() };
    try {
      await saveCultureItem(item);
      setItems(current => [item,...current.filter(entry => entry.id !== item.id)]);
      setDraft(blank()); setMessageItem(item.title); setMessage("Saved {name}.");
    } catch { setError('The browser could not save this item. Try removing a large attachment.'); }
    finally { setBusy(false); }
  }

  async function deleteItem(item: CultureItem) {
    if (busy) return;
    setBusy(true); setError(''); setMessage('');
    try {
      await removeCultureItem(item.id);
      setItems(current => current.filter(entry => entry.id !== item.id));
      if (draft.id === item.id) setDraft(blank());
      setMessageItem(item.title); setMessage("Removed {name}.");
    } catch { setError('The browser could not remove this item.'); }
    finally { setRemoving(undefined); setBusy(false); }
  }

  return <div className="collection-layout">
    <form className="studio-panel collection-form" onSubmit={event => void save(event)}>
      <div><p className="mono eyebrow">{t("Culture item studio")}</p><h2>{t(draft.id ? 'Edit an item' : 'Document a tradition')}</h2></div>
      <label>{t("Title")}<input ref={editor} required maxLength={90} value={draft.title} onChange={event => setDraft({ ...draft,title:event.target.value })} placeholder={t("A drum from my village")} /></label>
      <div className="collection-fields"><label>{t("Category")}<select value={draft.category} onChange={event => setDraft({ ...draft,category:event.target.value as Draft['category'] })}>{categories.map(category => <option key={category} value={category}>{t(category)}</option>)}</select></label><label>{t("Place ")}<span>{t("(optional)")}</span><input maxLength={80} value={draft.location} onChange={event => setDraft({ ...draft,location:event.target.value })} placeholder={t("Kandy, Central Province")} /></label></div>
      <label>{t("Description")}<textarea required rows={4} maxLength={1200} value={draft.description} onChange={event => setDraft({ ...draft,description:event.target.value })} placeholder={t("Describe who made it, how it’s used, or what it means to your community.")} /></label>
      <label className="media-picker">{t("Photos and videos")}<input type="file" className="collection-file" accept={allowed} multiple onChange={attach}/><span className="sinhala-file-button" lang="si">ගොනු තෝරන්න</span><small>{t("Up to 4 files and 30 MB per item.")}</small></label>
      {draft.media.map(media => <div className="media-draft" key={media.id}>{media.kind === 'video' ? <Film size={16}/> : <FileImage size={16}/>}<strong title={media.name}>{media.name}</strong><button type="button" className="button quiet square" aria-label={formatMessage(t("Remove attachment {name}"), { name: media.name })} onClick={() => setDraft(current => ({ ...current,media:current.media.filter(value => value.id !== media.id) }))}><Trash2 size={15}/></button><label>{t("Description for ")}{t(media.kind)}<input maxLength={160} value={media.caption} onChange={event => setDraft(current => ({ ...current,media:current.media.map(item => item.id === media.id ? { ...item,caption:event.target.value } : item) }))}/></label></div>)}
      <div className="challenge-actions"><button className="button primary" disabled={busy || !loaded}><Save size={16}/>{t(busy ? 'Working…' : 'Save item')}</button>{draft.id && <button type="button" className="button quiet" onClick={() => { setDraft(blank()); setMessage('Editing cancelled.'); }}><Plus size={16}/>{t(" New item")}</button>}</div>
      {error && <p role="alert" className="note collection-error">{t(error)}</p>}<p role="status" className="note">{formatMessage(t(message), { name: messageItem })}</p>
    </form>
    <section className="collection-items" aria-label={t("Saved culture items")}><h2>{t("My collection")}</h2><p className="note">{t("Your entries and media are saved in this browser on this device.")}</p>
      {!items.length && loaded && <p className="context-box collection-empty">{t("Your collection is empty. Save an object, festival memory or family tradition to start.")}</p>}
      {items.map(item => <article key={item.id} className="context-box collection-item"><p className="mono lab-category">{t(item.category)}</p><h3>{item.title}</h3>{item.location && <p className="item-location"><MapPin size={15}/>{item.location}</p>}<p className="item-description">{item.description}</p>{item.media.length > 0 && <div className="personal-media-grid">{item.media.map(media => <Media key={media.id} media={media}/>)}</div>}
        <div className="challenge-actions"><button className="button quiet" disabled={busy} onClick={() => { setDraft(item);setRemoving(undefined);setError('');editor.current?.focus(); }}><Pencil size={16}/>{t(" Edit")}</button>{removing === item.id ? <><button className="button quiet" disabled={busy} onClick={() => void deleteItem(item)}>{t("Confirm removal")}</button><button className="button quiet" onClick={() => setRemoving(undefined)}>{t("Keep item")}</button></> : <button className="button quiet" disabled={busy} onClick={() => setRemoving(item.id)}><Trash2 size={16}/>{t(" Remove")}</button>}</div>
      </article>)}
    </section>
  </div>;
}
