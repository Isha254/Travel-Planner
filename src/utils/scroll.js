import { NAVBAR_HEIGHT } from '@/layouts/constants';

/**
 * Scroll to a page section by hash (e.g. "#destinations").
 */
export function scrollToHash(hash, behavior = 'smooth') {
  if (!hash) return false;

  const id = hash.replace(/^#/, '');
  const element = document.getElementById(id);

  if (!element) return false;

  const top = element.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT - 16;
  window.scrollTo({ top: Math.max(0, top), behavior });

  return true;
}
