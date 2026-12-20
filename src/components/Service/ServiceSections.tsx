import { Accordion } from "@/components/Accordion";
import { SPEC_PHASE_COLUMN_CLASS, SpecPhase, SpecTable } from "@/components/SpecTable";
import { TeamRows } from "@/components/TeamRows";
import { SECTION, SectionHeading, SectionRule } from "@/components/Ui";
import type { ServiceCopy, ServiceLabels, ServiceSection } from "@/content/servicePage";

/**
 * Desktop tracks of a ruled row with a title and one wide cell. They repeat
 * the tracks of a two-column SpecRow, so the cell (TRACK_CELL) starts where
 * the first column of the rows above it starts.
 */
export const ROW_TRACKS =
  "lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,4fr)_1.5rem]";
export const TRACK_CELL = "lg:col-span-3";

/** Three short facts under the hero, ruled like the evidence list. */
export function FactRow({ label, facts }: { label: string; facts: string[] }) {
  return (
    <ul aria-label={label} className="grid md:grid-cols-3 md:gap-x-12">
      {facts.map((fact) => (
        <li
          key={fact}
          className="border-b border-[var(--border)] py-5 text-[1.0625rem] font-medium leading-snug text-[var(--text)]"
        >
          {fact}
        </li>
      ))}
    </ul>
  );
}

/** Long-form section: heading on the left, paragraphs at a 62ch measure. */
export function LongFormSection({ section }: { section: ServiceSection }) {
  return (
    <section className={`${SECTION} pt-24 md:pt-32`}>
      <SectionRule />
      <div className="grid gap-x-12 gap-y-6 pt-8 md:pt-10 lg:grid-cols-12">
        <h2 className="max-w-[18ch] lg:col-span-5">{section.heading}</h2>
        {/* The wrapper sets the measure once, so lead and body share a column. */}
        <div className="body space-y-5 lg:col-span-7">
          {section.body.split("\n\n").map((paragraph, index) => (
            <p
              key={paragraph}
              className={index === 0 ? "lead text-[var(--text)]" : "text-[var(--text-muted)]"}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The people of the studio: heading on the left, ruled rows on the right. */
export function PeopleSection({ people }: { people: NonNullable<ServiceCopy["people"]> }) {
  return (
    <section className={`${SECTION} pt-24 md:pt-32`}>
      <SectionRule />
      <div className="grid gap-x-12 gap-y-6 pt-8 md:pt-10 lg:grid-cols-12">
        <h2 className="max-w-[18ch] lg:col-span-5">{people.heading}</h2>
        <TeamRows linkLabel={people.teamLink} className="lg:col-span-7" />
      </div>
    </section>
  );
}

/** Process phases as a ruled table on a surface band. */
export function ProcessSection({
  process,
  columns,
}: {
  process: ServiceCopy["process"];
  columns: ServiceLabels["processColumns"];
}) {
  return (
    <section className="mt-24 bg-[var(--surface)] py-20 md:mt-32 md:py-28">
      <div className={SECTION}>
        <SectionHeading title={process.title} />
        <SpecTable
          className="mt-10 md:mt-12"
          caption={process.title}
          columns={[
            { header: columns.phase, className: SPEC_PHASE_COLUMN_CLASS },
            { header: columns.work },
            { header: columns.deliverable, className: "md:w-[26%]" },
          ]}
          rows={process.steps.map((step, index) => ({
            id: step.title,
            cells: [
              <SpecPhase number={index + 1} name={step.title} />,
              <span className="body-sm block text-[var(--text-muted)]">{step.desc}</span>,
              <span className="ui block text-[var(--text)]">{step.deliverable}</span>,
            ],
          }))}
        />
      </div>
    </section>
  );
}

/** Sector examples as a ruled list: name on the left, what it covers on the right. */
export function SectorList({ useCases }: { useCases: ServiceCopy["useCases"] }) {
  return (
    <section className={`${SECTION} pt-24 md:pt-32`}>
      <SectionHeading title={useCases.title} />
      <ul className="mt-10 border-t border-[var(--border)] md:mt-12">
        {useCases.items.map((item) => (
          <li
            key={item.title}
            className={`grid gap-x-8 gap-y-2 border-b border-[var(--border)] py-6 ${ROW_TRACKS}`}
          >
            <h3 className="text-[1.125rem] md:text-[1.1875rem]">{item.title}</h3>
            <p className={`body-sm max-w-[62ch] text-[var(--text-muted)] ${TRACK_CELL}`}>
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Questions and answers: title and note on the left, accordion on the right. */
export function FaqSection({ faq }: { faq: ServiceCopy["faq"] }) {
  return (
    <section className={`${SECTION} py-24 md:py-32`}>
      <SectionRule />
      <div className="grid gap-x-12 gap-y-10 pt-8 md:pt-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="max-w-[16ch]">{faq.title}</h2>
          <p className="body mt-5 max-w-[34ch] text-[var(--text-muted)]">{faq.subtitle}</p>
        </div>
        {/* From lg up the first question sits level with the title. */}
        <Accordion className="lg:col-span-7 lg:-mt-6 lg:border-t-0" items={faq.items} />
      </div>
    </section>
  );
}
