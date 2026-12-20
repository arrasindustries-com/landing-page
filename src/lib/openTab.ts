/**
 * Opens a URL in a new tab and says whether the browser allowed it. With the
 * "noopener" feature window.open always returns null, so a blocked window
 * could not be told apart from an opened one: the opener link is cut by
 * hand instead.
 */
export function openInNewTab(url: string): boolean {
  const opened = window.open(url, "_blank");
  if (!opened) return false;
  opened.opener = null;
  return true;
}
