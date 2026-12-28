import { useEffect } from "react";
import { useLocation } from "react-router";

function scrollToId(id: string): boolean {
  const target = document.getElementById(id);
  target?.scrollIntoView();
  return target !== null;
}

/**
 * Scrolls to the hash target on navigation, or to the top without one.
 * `key` changes on every navigation, so choosing the same section again still scrolls.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    // Not decoded: section ids are plain ASCII, and decodeURIComponent throws on input like "#%".
    const id = hash.slice(1);
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    if (scrollToId(id)) return;
    const raf = window.requestAnimationFrame(() => {
      if (!scrollToId(id)) window.scrollTo(0, 0);
    });
    return () => {
      window.cancelAnimationFrame(raf);
    };
  }, [pathname, hash, key]);

  return null;
}
