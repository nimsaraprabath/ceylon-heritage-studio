export const categories = ['Craft','Performance','Food','Celebration','Place','Oral history'] as const;
export type CultureCategory = typeof categories[number];

export interface CultureMedia { id:string; file:Blob; name:string; caption:string; kind:'photo' | 'video' }
export interface CultureItem {
  id: string;
  title: string;
  description: string;
  category: CultureCategory;
  location: string;
  media: CultureMedia[];
  updatedAt: number;
}

const photoTypes = new Set(['image/jpeg','image/png','image/webp','image/gif','image/avif']);
const videoTypes = new Set(['video/mp4','video/webm','video/ogg']);
export const maxMediaBytes = 30 * 1024 * 1024;

export function mediaKind(type: string) {
  if (photoTypes.has(type)) return 'photo';
  if (videoTypes.has(type)) return 'video';
  return undefined;
}

async function collectionRequest<T>(mode: IDBTransactionMode, request: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await new Promise<IDBDatabase>((resolve,reject) => {
    const opening = indexedDB.open('ceylon-heritage-culture',1);
    opening.onupgradeneeded = () => opening.result.createObjectStore('items',{ keyPath:'id' });
    opening.onsuccess = () => resolve(opening.result);
    opening.onerror = () => reject(opening.error);
  });
  try {
    return await new Promise((resolve,reject) => {
      const transaction = database.transaction('items',mode);
      const operation = request(transaction.objectStore('items'));
      transaction.oncomplete = () => resolve(operation.result);
      transaction.onabort = () => reject(transaction.error ?? operation.error ?? new Error('Storage transaction aborted'));
      transaction.onerror = () => reject(transaction.error ?? operation.error);
    });
  } finally { database.close(); }
}

export async function loadCultureItems(): Promise<CultureItem[]> {
  const items: CultureItem[] = await collectionRequest('readonly',store => store.getAll());
  return items.sort((first,second) => second.updatedAt - first.updatedAt);
}

export function saveCultureItem(item: CultureItem) { return collectionRequest('readwrite',store => store.put(item)); }
export function removeCultureItem(id: string) { return collectionRequest('readwrite',store => store.delete(id)); }
