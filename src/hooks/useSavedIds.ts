
import { useCallback, useEffect, useState } from 'react';
import { loadSavedIds, storeSavedIds } from '../lib/savedStorage';

export function useSavedIds() {
  const [savedIds, setSavedIds] = useState<number[]>([]);

  useEffect(() => {
    loadSavedIds().then(setSavedIds);
  }, []);

  const toggleSaved = useCallback((id: number) => {
    setSavedIds((currentIds) => {
      const next = currentIds.includes(id)
        ? currentIds.filter((savedId) => savedId !== id)
        : [...currentIds, id];

      storeSavedIds(next);
      return next;
    });
  }, []);

  return { savedIds, toggleSaved };
}
