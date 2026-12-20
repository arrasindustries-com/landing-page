import { describe, expect, it } from "vitest";
import { SITE } from "@/config/site";
import {
  EMPTY_CONTACT_FORM,
  buildContactMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
  missingContactFields,
  type ContactForm,
} from "./contact";

const FULL: ContactForm = {
  name: "  Ada Rossi ",
  activity: "Studio tecnico",
  contact: "ada@example.org",
  objective: "Vorremmo un gestionale per gli ordini.",
};

describe("missingContactFields", () => {
  it("reports both required fields on an empty form, in form order", () => {
    expect(missingContactFields(EMPTY_CONTACT_FORM)).toEqual(["contact", "objective"]);
  });

  it("treats whitespace as empty", () => {
    expect(missingContactFields({ ...FULL, contact: "   " })).toEqual(["contact"]);
  });

  it("reports nothing when both are filled", () => {
    expect(missingContactFields(FULL)).toEqual([]);
  });
});

describe("buildContactMessage", () => {
  it("opens with the greeting of each language", () => {
    expect(buildContactMessage(FULL, "it").startsWith("Buongiorno,\n")).toBe(true);
    expect(buildContactMessage(FULL, "en").startsWith("Hello,\n")).toBe(true);
  });

  it("puts the visitor's words first, then the trimmed details with labels", () => {
    expect(buildContactMessage(FULL, "it")).toBe(
      [
        "Buongiorno,",
        "Vorremmo un gestionale per gli ordini.",
        "",
        "Nome: Ada Rossi",
        "Azienda o settore: Studio tecnico",
        "Contatto: ada@example.org",
      ].join("\n"),
    );
  });

  it("leaves out the lines of empty fields", () => {
    const message = buildContactMessage({ ...FULL, name: "", activity: " " }, "en");
    expect(message).toBe("Hello,\nVorremmo un gestionale per gli ordini.\n\nContact: ada@example.org");
  });

  it("asks for information when the form is empty", () => {
    expect(buildContactMessage(EMPTY_CONTACT_FORM, "it")).toBe(
      "Buongiorno, vorrei informazioni sui vostri servizi.",
    );
    expect(buildContactMessage(EMPTY_CONTACT_FORM, "en")).toBe(
      "Hello, I would like some information about your services.",
    );
  });

  it("asks for a call when only details were given", () => {
    expect(buildContactMessage({ ...EMPTY_CONTACT_FORM, name: "Ada" }, "en")).toBe(
      "Hello, I would like to arrange a free call.\n\nName: Ada",
    );
  });
});

describe("buildWhatsAppUrl", () => {
  it("targets the configured number and carries the encoded message", () => {
    const url = new URL(buildWhatsAppUrl(FULL, "it"));
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe(`/${SITE.whatsappNumber}`);
    expect(url.searchParams.get("text")).toBe(buildContactMessage(FULL, "it"));
  });

  it("keeps characters that would break a query string inside the text", () => {
    const form = { ...FULL, objective: "Budget & tempi? 100% #1" };
    const url = new URL(buildWhatsAppUrl(form, "en"));
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    expect(url.hash).toBe("");
    expect(url.searchParams.get("text")).toContain("Budget & tempi? 100% #1");
  });
});

describe("buildMailtoUrl", () => {
  it("addresses the configured mailbox with subject and body", () => {
    const url = buildMailtoUrl(FULL, "en");
    expect(url.startsWith(`mailto:${SITE.email}?subject=`)).toBe(true);
    const query = new URLSearchParams(url.slice(url.indexOf("?") + 1).replaceAll("+", "%2B"));
    expect(query.get("subject")).toBe("Enquiry from Ada Rossi");
    expect(query.get("body")).toBe(buildContactMessage(FULL, "en"));
  });

  it("uses the generic subject when no name was given", () => {
    const url = buildMailtoUrl({ ...FULL, name: "" }, "it");
    expect(decodeURIComponent(url)).toContain("subject=Richiesta dal sito&body=");
  });

  it("encodes line breaks, which a mailto body needs as %0A", () => {
    expect(buildMailtoUrl(FULL, "it")).toContain("%0A");
    expect(buildMailtoUrl(FULL, "it")).not.toContain("\n");
  });
});
