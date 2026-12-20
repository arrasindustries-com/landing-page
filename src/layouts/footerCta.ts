import { useLayoutEffect } from "react";
import { useLocation, useOutletContext } from "react-router-dom";

/** Text of the call-to-action band above the footer. */
export interface FooterCta {
  title: string;
  subtitle: string;
  buttonText: string;
}

/** A page's choice for the band: its own text, or false for no band. */
export type FooterCtaChoice = FooterCta | false;

/** What RootLayout hands to the routed pages through the outlet. */
export interface LayoutOutletContext {
  /** Records the choice made by the page at `path`. */
  setFooterCta: (path: string, choice: FooterCtaChoice) => void;
}

/**
 * Lets a page decide the footer band: pass the text to show, or false to
 * hide it. Pages that do not call the hook get the default band. The choice
 * is stored with the path, so it never leaks to the next page.
 */
export function useFooterCta(choice: FooterCtaChoice): void {
  const { setFooterCta } = useOutletContext<LayoutOutletContext>();
  const { pathname } = useLocation();
  const enabled = choice !== false;
  const title = enabled ? choice.title : "";
  const subtitle = enabled ? choice.subtitle : "";
  const buttonText = enabled ? choice.buttonText : "";

  // Layout effect: the band is settled before the first paint of the page.
  useLayoutEffect(() => {
    setFooterCta(pathname, enabled ? { title, subtitle, buttonText } : false);
  }, [setFooterCta, pathname, enabled, title, subtitle, buttonText]);
}
