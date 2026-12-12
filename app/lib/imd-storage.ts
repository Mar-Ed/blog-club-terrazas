import { isImdSubmission, type ImdSubmission } from './imd-scoring';

const key = 'club-terrazas:imd:submissions:v1';
const event = 'club-terrazas:imd:saved';

export function subscribeImdHistory(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(event, listener);
  return () => { window.removeEventListener('storage', listener); window.removeEventListener(event, listener); };
}

export function imdHistorySnapshot() {
  try { return window.localStorage.getItem(key) ?? ''; } catch { return ''; }
}

export const imdHistoryServerSnapshot = () => '';

export function parseImdHistory(raw: string): { records: ImdSubmission[]; unreadable: boolean } {
  if (!raw) return { records: [], unreadable: false };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isImdSubmission)) return { records: [], unreadable: true };
    return { records: parsed, unreadable: false };
  } catch { return { records: [], unreadable: true }; }
}

export function saveImdSubmission(record: ImdSubmission) {
  if (!isImdSubmission(record)) throw new Error('No se pudo validar la evaluación.');
  const history = parseImdHistory(window.localStorage.getItem(key) ?? '');
  if (history.unreadable) throw new Error('El historial existente no se puede leer y se ha conservado sin sobrescribirlo. Descarga este resultado en Excel.');
  if (history.records.some(item => item.id === record.id)) return;
  if (history.records.length >= 500) throw new Error('El historial local alcanzó 500 evaluaciones. Descarga este resultado en Excel.');
  window.localStorage.setItem(key, JSON.stringify([...history.records, record]));
  window.dispatchEvent(new Event(event));
}
