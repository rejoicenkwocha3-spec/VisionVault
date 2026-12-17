'use client';
import { useEffect, useState } from 'react';
import { supabaseBrowser } from './supabase/client';
/** Resolve private storage paths to short-lived signed URLs. */
export function useSigned(paths: string[]) {
  const [map, setMap] = useState<Record<string, string>>({});
  const key = paths.join('|');
  useEffect(() => {
    const missing = paths.filter((p) => !map[p]); if (!missing.length) return;
    supabaseBrowser().storage.from('assets').createSignedUrls(missing, 3600).then(({ data }) => {
      if (data) setMap((m) => ({ ...m, ...Object.fromEntries(data.filter((d) => d.signedUrl && d.path).map((d) => [d.path as string, d.signedUrl as string])) }));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return map;
}
