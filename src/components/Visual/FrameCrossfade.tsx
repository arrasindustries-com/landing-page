import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Loads and decodes one image so the next crossfade never waits on it. */
function preload(src: string): Promise<void> {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  return img
    .decode()
    .catch(() => undefined);
}

/**
 * Hero image sequence shown as a slow, continuous crossfade.
 *
 * The new frame fades in on top of the previous one, which stays fully
 * opaque underneath, so the background never shows through between frames.
 * Every frame also zooms slowly (CSS `.frame-zoom`) so the picture keeps
 * moving while it is held. Only the next frame is preloaded, and the cycle
 * stops when the element is off-screen, the tab is hidden, `paused` is set
 * or the user prefers reduced motion (first frame shown, static).
 */
export function FrameCrossfade({
  frames,
  alt,
  className,
  intervalMs = 5200,
  fadeMs = 1800,
  objectPosition = "center",
  paused = false,
}: {
  frames: string[];
  alt: string;
  className?: string;
  /** Time each frame is held before the next one starts to fade in. */
  intervalMs?: number;
  /** Duration of the crossfade. */
  fadeMs?: number;
  objectPosition?: string;
  paused?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [pageHidden, setPageHidden] = useState(false);

  const hasMultipleFrames = frames.length > 1;
  const running =
    hasMultipleFrames && !shouldReduceMotion && !paused && inView && !pageHidden;

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!running) return;
    let cancelled = false;
    const nextSrc = frames[(tick + 1) % frames.length];
    const ready = preload(nextSrc);
    const id = window.setTimeout(() => {
      void ready.then(() => {
        if (!cancelled) setTick((value) => value + 1);
      });
    }, intervalMs);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, [running, tick, frames, intervalMs]);

  const zoomStyle = {
    objectPosition,
    animationDuration: `${intervalMs + fadeMs * 2}ms`,
  };
  const imgClass = "absolute inset-0 h-full w-full object-cover";

  if (!hasMultipleFrames || shouldReduceMotion) {
    return (
      <div ref={containerRef} className={`relative ${className ?? ""}`}>
        <img
          src={frames[0]}
          alt={alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={{ objectPosition }}
          className={imgClass}
        />
      </div>
    );
  }

  const layers =
    tick === 0
      ? [{ key: 0, src: frames[0], current: true }]
      : [
          { key: tick - 1, src: frames[(tick - 1) % frames.length], current: false },
          { key: tick, src: frames[tick % frames.length], current: true },
        ];

  return (
    <div
      ref={containerRef}
      className={`relative ${className ?? ""}`}
      data-paused={!running}
    >
      {layers.map((layer) => (
        <motion.img
          key={layer.key}
          src={layer.src}
          alt={layer.current ? alt : ""}
          aria-hidden={!layer.current}
          loading="eager"
          // The first frame is the likely LCP image; the prerendered HTML
          // also preloads it (scripts/prerender-meta.mjs).
          fetchPriority={layer.key === 0 ? "high" : "auto"}
          decoding="async"
          style={zoomStyle}
          className={`${imgClass} frame-zoom`}
          initial={layer.key === 0 ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: fadeMs / 1000, ease: [0.45, 0, 0.55, 1] }}
        />
      ))}
    </div>
  );
}
