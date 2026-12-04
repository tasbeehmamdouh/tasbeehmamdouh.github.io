import { useEffect } from 'react';

const DEFAULT_TITLE = 'Tasbeeh Mamdouh, Web Developer';

// Sets the tab title and meta description for the current page, and restores them on leave.
export function usePageMeta(title, description) {
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    const prevTitle = document.title;
    const prevDesc = meta?.getAttribute('content');
    document.title = title ? `${title} | Tasbeeh Mamdouh` : DEFAULT_TITLE;
    if (meta && description) meta.setAttribute('content', description);
    return () => {
      document.title = prevTitle;
      if (meta && prevDesc) meta.setAttribute('content', prevDesc);
    };
  }, [title, description]);
}
