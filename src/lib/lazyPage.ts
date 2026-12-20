import { createElement, lazy, type ComponentType } from "react";
import { createRenewable, retryOnce, type Renewable } from "./retry";

/** Every lazy page of the router, so the failed ones can be renewed together. */
const pages: Renewable<ComponentType>[] = [];

/**
 * A page loaded on demand. Its import is tried twice before it fails. A
 * failed page stays failed, and shows the error message, until
 * `renewFailedPages` is called: the next render then starts a new import.
 *
 * @param load The dynamic import of the page module.
 */
export function lazyPage(load: () => Promise<{ default: ComponentType }>): ComponentType {
  const page = createRenewable<{ default: ComponentType }, ComponentType>(retryOnce(load), lazy);
  pages.push(page);
  return function Page() {
    return createElement(page.current());
  };
}

/**
 * Lets the pages whose import failed be imported again. Called when the
 * error message of a page is left or its retry button is pressed.
 */
export function renewFailedPages(): void {
  for (const page of pages) page.renew();
}
