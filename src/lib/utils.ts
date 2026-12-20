import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { ContactRequest } from "@/types/types";
import { SITE } from "@/config/site";
import { safeStorage } from "@/lib/safeStorage";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

/**
 * Router state for a navigation that changes the URL but stays on the same
 * view (for example a tab stored in the query string): RootLayout does not
 * scroll to the top for it.
 */
export const KEEP_SCROLL_STATE = { keepScroll: true } as const;

/** True when a location's state is KEEP_SCROLL_STATE. */
export function keepsScroll(state: unknown): boolean {
    return (
        typeof state === "object" &&
        state !== null &&
        (state as { keepScroll?: unknown }).keepScroll === true
    );
}

export function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    // Measure only the fixed top bar (the header's first child): while the
    // mobile menu is open or closing, the whole <header> is much taller.
    const header = document.querySelector("header");
    const bar = header?.firstElementChild ?? header;
    const headerHeight = bar?.getBoundingClientRect().height ?? 76;
    const offset = headerHeight + 10;
    const top = window.scrollY + el.getBoundingClientRect().top - offset;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? "auto" : "smooth",
    });
}

export function openWhatsApp(form?: ContactRequest, selectedLanguage?: string) {
  const lang = selectedLanguage || safeStorage.get("language") || "it";
  const hasFormData =
    !!form && Object.values(form).some((value) => value.trim().length > 0);
  const userMessage = form?.objective?.trim();

  const message = hasFormData
    ? lang === "it"
      ? [
          userMessage && userMessage.length > 0
            ? userMessage
            : "Ciao! Vorrei prenotare una call gratuita.",
          "",
          `Nome: ${form?.name || "-"}`,
          `Azienda o settore: ${form?.activity || "-"}`,
          `Contatto: ${form?.contact || "-"}`,
        ].join("\n")
      : [
          userMessage && userMessage.length > 0
            ? userMessage
            : "Hi! I'd like to book a free call.",
          "",
          `Name: ${form?.name || "-"}`,
          `Company or industry: ${form?.activity || "-"}`,
          `Contact: ${form?.contact || "-"}`,
        ].join("\n")
    : lang === "it"
      ? "Ciao! Vorrei informazioni sui vostri servizi."
      : "Hi! I'd like information about your services.";

  const text = encodeURIComponent(message);
  window.open(`https://wa.me/${SITE.whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");
}
