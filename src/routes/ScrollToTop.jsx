import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageTitle } from './routeConfig';
import { scrollToHash } from '@/utils/scroll';

/**
 * Scrolls to top (or hash target) and updates document title on route change.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = getPageTitle(pathname);

    if (hash) {
      const timer = window.setTimeout(() => {
        if (!scrollToHash(hash)) {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      }, 100);

      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}
