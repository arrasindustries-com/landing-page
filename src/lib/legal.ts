import type { LegalInfo } from "@/config/site";

/** Labels printed before the VAT number and the registered office. */
export interface LegalLabels {
  vat: string;
  office: string;
}

/**
 * Parts of the footer legal line, built only from the fields that exist.
 * With no legal data the result is the copyright notice alone.
 */
export function buildLegalLine(
  legal: LegalInfo,
  brandName: string,
  year: number,
  labels: LegalLabels,
): string[] {
  const parts = [`© ${year} ${legal.legalName ?? brandName}`];
  if (legal.vatNumber) parts.push(`${labels.vat} ${legal.vatNumber}`);
  if (legal.registeredOffice) parts.push(`${labels.office}: ${legal.registeredOffice}`);
  return parts;
}
