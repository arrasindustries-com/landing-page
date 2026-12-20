import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/** One question and its answer. */
export interface AccordionItem {
  title: string;
  content: ReactNode;
}

/** Length of the open/close movement; the CSS transition and the timer share it. */
const TRANSITION_MS = 300;

/** Which panel is open, and whether it opened without the movement. */
interface OpenState {
  index: number | null;
  /** True when the browser opened the panel to show a search match. */
  instant: boolean;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Answer panel. While closed it carries `hidden="until-found"`: the text is
 * not rendered, focusable or read aloud, yet the browser's find-in-page and
 * links to a text fragment still reach it and fire `beforematch`, which
 * opens the panel. Browsers without that value treat it as plain `hidden`.
 * The attribute is set from an effect because it has to wait for the closing
 * movement to end.
 */
function AccordionPanel({
  id,
  labelledBy,
  index,
  open,
  instant,
  onMatch,
  children,
}: {
  id: string;
  labelledBy: string;
  index: number;
  open: boolean;
  instant: boolean;
  /** Called when the browser finds a match inside the closed panel. */
  onMatch: (index: number) => void;
  children: ReactNode;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);

  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const isFirstRun = firstRun.current;
    firstRun.current = false;

    if (open) {
      content.removeAttribute("hidden");
      return;
    }
    const hide = () => content.setAttribute("hidden", "until-found");
    if (isFirstRun || prefersReducedMotion()) {
      hide();
      return;
    }
    const timer = window.setTimeout(hide, TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const handleMatch = () => onMatch(index);
    content.addEventListener("beforematch", handleMatch);
    return () => content.removeEventListener("beforematch", handleMatch);
  }, [index, onMatch]);

  return (
    <div
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      className={cn(
        "grid transition-[grid-template-rows] ease-out motion-reduce:transition-none",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
      )}
      style={{ transitionDuration: instant ? "0ms" : `${TRANSITION_MS}ms` }}
    >
      <div ref={contentRef} className="min-h-0 overflow-hidden">
        <div className="body pb-7 text-[var(--text-muted)]">{children}</div>
      </div>
    </div>
  );
}

/**
 * FAQ accordion, one panel open at a time. Every answer stays in the
 * document and can be found with the browser's search, each question is a
 * heading with a button, and the open/close movement is a CSS grid-rows
 * transition.
 */
export function Accordion({
  items,
  className,
}: {
  items: AccordionItem[];
  className?: string;
}) {
  const baseId = useId();
  const [state, setState] = useState<OpenState>({ index: 0, instant: false });

  // Committed at once and without the movement, so the match is laid out
  // before the browser scrolls to it.
  const openForMatch = useCallback((index: number) => {
    flushSync(() => setState({ index, instant: true }));
  }, []);

  return (
    <div className={cn("border-t border-[var(--border)]", className)}>
      {items.map((item, index) => {
        const isOpen = state.index === index;
        const buttonId = `${baseId}-q-${index}`;
        const panelId = `${baseId}-a-${index}`;
        return (
          <div key={item.title} className="border-b border-[var(--border)]">
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left text-[var(--text)]"
                onClick={() => setState({ index: isOpen ? null : index, instant: false })}
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span>{item.title}</span>
                <span
                  className={cn(
                    "mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--border)] text-[var(--text-muted)] transition-colors duration-150 group-hover:border-[var(--border-strong)]",
                    isOpen && "border-[var(--accent-bright)] text-[var(--accent)]",
                  )}
                >
                  <Plus
                    aria-hidden
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-300 motion-reduce:transition-none",
                      isOpen && "rotate-45",
                    )}
                  />
                </span>
              </button>
            </h3>
            <AccordionPanel
              id={panelId}
              labelledBy={buttonId}
              index={index}
              open={isOpen}
              instant={state.instant}
              onMatch={openForMatch}
            >
              {item.content}
            </AccordionPanel>
          </div>
        );
      })}
    </div>
  );
}
