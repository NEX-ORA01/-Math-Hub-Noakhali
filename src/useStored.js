import { useEffect, useState } from 'react';

// Only visitor-added entries are saved, so edits to the defaults in data.js reach everyone.
// Same keys as the old site, so existing entries carry over.
export default function useStored(key, defaults) {
  const [value, setValue] = useState(() => {
    const ids = new Set(defaults.map((d) => d.id));
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(saved)) return [...saved.filter((s) => s && !ids.has(s.id)), ...defaults];
    } catch { /* bad or unavailable storage */ }
    return defaults;
  });
  useEffect(() => {
    const ids = new Set(defaults.map((d) => d.id));
    try { localStorage.setItem(key, JSON.stringify(value.filter((v) => !ids.has(v.id)))); } catch { /* storage unavailable */ }
  }, [key, value, defaults]);
  return [value, setValue];
}
