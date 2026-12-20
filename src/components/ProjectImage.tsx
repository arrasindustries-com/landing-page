import type { ProjectImageFit } from "@/lib/projects";
import { cn } from "@/lib/utils";

/* Pixel size of the screenshots under public/images/projects (16:10). */
const SHOT_WIDTH = 1600;
const SHOT_HEIGHT = 1000;

/*
 * A logo is blended into the tile, so its white ground takes the tile
 * colour: multiply on the light tile; inverted (hue kept) and screened on
 * the dark one. A screenshot is only dimmed a little in the dark theme.
 */
const FIT_CLASS: Record<ProjectImageFit, string> = {
  cover: "object-cover object-top [[data-theme=dark]_&]:brightness-[0.86]",
  contain:
    "object-contain p-[9%] mix-blend-multiply [[data-theme=dark]_&]:mix-blend-screen [[data-theme=dark]_&]:invert [[data-theme=dark]_&]:hue-rotate-180",
};

/**
 * Picture of a project in a plain 16:10 tile with a one-pixel frame. The
 * box keeps its ratio before the file loads, so nothing shifts below it.
 */
export function ProjectImage({
  src,
  alt,
  fit = "cover",
  eager = false,
  className,
}: {
  src: string;
  alt: string;
  fit?: ProjectImageFit;
  /** Load at once, for a picture near the top of the page. */
  eager?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "aspect-[16/10] overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-strong)]",
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        width={SHOT_WIDTH}
        height={SHOT_HEIGHT}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn("h-full w-full", FIT_CLASS[fit])}
      />
    </div>
  );
}
