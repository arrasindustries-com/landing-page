import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { ContactRequest } from "@/types/types";
import { SITE } from "@/config/site";
import { safeStorage } from "@/lib/safeStorage";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.querySelector("header");
    const headerHeight = header?.getBoundingClientRect().height ?? 72;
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
  const lang = selectedLanguage || safeStorage.get("language") || "en";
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
          `Attività: ${form?.activity || "-"}`,
          `Contatto: ${form?.contact || "-"}`,
          ...(userMessage && userMessage.length > 0
            ? []
            : [`Obiettivo + vincoli: ${form?.objective || "-"}`]),
        ].join("\n")
      : [
          userMessage && userMessage.length > 0
            ? userMessage
            : "Hi! I'd like to book a free call.",
          "",
          `Name: ${form?.name || "-"}`,
          `Business: ${form?.activity || "-"}`,
          `Contact: ${form?.contact || "-"}`,
          ...(userMessage && userMessage.length > 0
            ? []
            : [`Objective + constraints: ${form?.objective || "-"}`]),
        ].join("\n")
    : lang === "it"
      ? "Ciao! Vorrei informazioni sui vostri servizi."
      : "Hi! I'd like information about your services.";

  const text = encodeURIComponent(message);
  window.open(`https://wa.me/${SITE.whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");
}
