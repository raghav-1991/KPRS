import { useEffect } from 'react';
import site from '@/config/site';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${site.titleSuffix} - ${title}` : site.titleSuffix;
  }, [title]);
}
