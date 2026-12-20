import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

const LOGO_WIDTH = 550;
const LOGO_HEIGHT = 140;

/**
 * The Arras logo for the current theme. Both files are in the page and CSS
 * shows the right one (`.logo-light`, `.logo-dark` in index.css), so the
 * choice also holds before React runs and on paper, where the light logo is
 * always used. `onInk` is for dark bands, which take the dark-ground logo
 * in both themes.
 */
export function SiteLogo({
  className,
  alt = "",
  onInk = false,
}: {
  /** Height classes; the width follows. */
  className?: string;
  alt?: string;
  onInk?: boolean;
}) {
  const shared = { width: LOGO_WIDTH, height: LOGO_HEIGHT, alt };
  if (onInk) {
    return (
      <img {...shared} src={SITE.logos.dark} loading="lazy" className={cn("w-auto", className)} />
    );
  }
  return (
    <>
      <img {...shared} src={SITE.logos.light} className={cn("logo-light w-auto", className)} />
      <img {...shared} src={SITE.logos.dark} className={cn("logo-dark w-auto", className)} />
    </>
  );
}
