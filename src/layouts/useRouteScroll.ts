import { useEffect, useRef } from "react";
import { NavigationType, useLocation, useNavigationType } from "react-router-dom";
import { hashTarget, scrollToIdWhenReady } from "@/lib/scroll";

/**
 * Scroll and focus after each navigation.
 * - A new page (PUSH or REPLACE) starts at the top at once, with no
 *   animation, and focus moves to <main> so keyboard and screen-reader users
 *   continue from the new content. Not on first load.
 * - A hash then scrolls to its target and moves focus there (the target may
 *   belong to a lazy page that is still loading).
 * - Back and forward (POP) are left to the browser, which restores the
 *   previous position.
 */
export function useRouteScroll(mainId: string): void {
  const location = useLocation();
  const navigationType = useNavigationType();
  // Key of the entry the app was opened on, and the last path handled.
  const firstKey = useRef(location.key);
  const lastPath = useRef(location.pathname);

  // location.key changes on every navigation, also when a link points to the
  // current URL, so the effect runs again in that case too.
  useEffect(() => {
    const pathChanged = lastPath.current !== location.pathname;
    lastPath.current = location.pathname;
    const isNewPage =
      location.key !== firstKey.current && navigationType !== NavigationType.Pop && (pathChanged || !location.hash);

    if (isNewPage) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.getElementById(mainId)?.focus({ preventScroll: true });
    }
    if (location.hash) {
      return scrollToIdWhenReady(hashTarget(location.hash));
    }
  }, [location.pathname, location.hash, location.key, navigationType, mainId]);
}
