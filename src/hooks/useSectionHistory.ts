import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_SECTION, isSectionId, type SectionId } from '../data/sections';

// Direct links use the hash (e.g. jasni07.github.io/#/projects) because
// GitHub Pages can't route real paths for a single-page app.
function readHash(): SectionId {
  const value = window.location.hash.replace(/^#\/?/, '');
  return isSectionId(value) ? value : DEFAULT_SECTION;
}

type HistoryState = { stack: SectionId[]; index: number };

/** In-window navigation history that powers the fake back/forward buttons. */
export function useSectionHistory() {
  const [state, setState] = useState<HistoryState>(() => ({ stack: [readHash()], index: 0 }));
  const current = state.stack[state.index];

  const navigate = useCallback((id: SectionId) => {
    setState((s) => {
      if (s.stack[s.index] === id) return s;
      const stack = [...s.stack.slice(0, s.index + 1), id];
      return { stack, index: stack.length - 1 };
    });
  }, []);

  const back = useCallback(() => setState((s) => ({ ...s, index: Math.max(0, s.index - 1) })), []);
  const forward = useCallback(
    () => setState((s) => ({ ...s, index: Math.min(s.stack.length - 1, s.index + 1) })),
    [],
  );

  // Keep the real URL in sync so links can be copied and shared.
  useEffect(() => {
    const hash = `#/${current}`;
    if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
    window.scrollTo({ top: 0 });
  }, [current]);

  // If someone edits the URL hash by hand, follow it.
  useEffect(() => {
    const onHash = () => navigate(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [navigate]);

  return {
    current,
    navigate,
    back,
    forward,
    canGoBack: state.index > 0,
    canGoForward: state.index < state.stack.length - 1,
  };
}
