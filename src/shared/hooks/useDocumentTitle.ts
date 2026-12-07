import { useEffect } from 'react';

/** Sets the document title and optional meta description for each route. */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
