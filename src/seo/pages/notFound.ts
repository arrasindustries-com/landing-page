import { notFoundContent } from "@/content/notFound";
import type { SeoBuilder } from "../pageSeo";

/**
 * SEO builder of the page shown for an unknown address: not indexed. The
 * requested path is kept only so the page can describe itself.
 */
export function notFoundSeo(pathname: string): SeoBuilder {
  return (language) => {
    const content = notFoundContent[language];
    return {
      title: content.seoTitle,
      description: content.text,
      heading: content.title,
      path: pathname,
      jsonLd: [],
      noindex: true,
    };
  };
}
