import type { DxfItem, SocialLinks } from '../types/dxf';
import { DEFAULT_ITEMS, DEFAULT_SOCIAL, WHATSAPP_URL } from './catalogLogic';

export const STORAGE_KEY = 'dxf_custom_files_v3';
export const FEE_KEY = 'dxf_express_fee_pkr';
export const SOCIAL_KEY = 'dxf_social_links_v1';
const DB_NAME = 'DXFCustomFilesDB';
const DB_STORE = 'vectorFiles';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(DB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function idbPut(key: string, value: Blob | File): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function idbGet(key: string): Promise<Blob | undefined> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readonly');
    const req = tx.objectStore(DB_STORE).get(key);
    req.onsuccess = () => resolve(req.result as Blob | undefined);
    req.onerror = () => reject(req.error);
  });
}

export function loadItems(): DxfItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as DxfItem[];
      }
    }
  } catch {
    // Fallback to default items if localStorage is unavailable or corrupted
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ITEMS));
  } catch {
    // Ignore storage quota errors
  }
  return [...DEFAULT_ITEMS];
}

export function saveItems(items: DxfItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSocialLinks(): SocialLinks {
  try {
    const raw = localStorage.getItem(SOCIAL_KEY);
    if (raw) {
      return { ...DEFAULT_SOCIAL, ...(JSON.parse(raw) as Partial<SocialLinks>) };
    }
  } catch {
    // Ignore parse errors
  }
  return { ...DEFAULT_SOCIAL };
}

export function saveSocialLinksToStorage(links: SocialLinks): void {
  try {
    localStorage.setItem(SOCIAL_KEY, JSON.stringify(links));
  } catch {
    // Ignore storage errors
  }
}

export function loadExpressFee(): number {
  try {
    return Math.max(0, Number(localStorage.getItem(FEE_KEY) || 0) || 0);
  } catch {
    return 0;
  }
}

export function saveExpressFeeToStorage(fee: number): void {
  try {
    localStorage.setItem(FEE_KEY, String(fee));
  } catch {
    // Ignore storage errors
  }
}

export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function openWhatsAppWithText(text: string): void {
  const href = `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
  const a = document.createElement('a');
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
