"use client";

import { useEffect, useRef, useState } from "react";

/** True when the visitor asked to save data or is on a slow connection. */
function onSlowOrMeteredConnection(): boolean {
  const conn = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return ["slow-2g", "2g", "3g"].includes(conn.effectiveType ?? "");
}

/** Runs `fn` once the page has finished loading and the main thread is idle. */
function afterLoadAndIdle(fn: () => void): () => void {
  let cancelled = false;
  let idleId: number | undefined;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const run = () => {
    if (cancelled) return;
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(() => !cancelled && fn(), { timeout: 2000 });
    } else {
      timeoutId = setTimeout(() => !cancelled && fn(), 200);
    }
  };
  if (document.readyState === "complete") run();
  else window.addEventListener("load", run, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", run);
    if (idleId !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
    if (timeoutId !== undefined) clearTimeout(timeoutId);
  };
}

/**
 * Muted ambient loop. Plays only while on screen (saves battery and data), never
 * plays for prefers-reduced-motion, Save-Data or slow connections (the poster stays),
 * and downloads nothing until it is about to play.
 *
 * `deferred` is for the above-the-fold hero: the parent renders the poster as a real
 * <Image> (so it is the LCP element), this video carries no poster of its own, stays
 * invisible, and only starts fetching after the page load event and an idle moment.
 * It fades in once it is actually playing.
 */
export function CineVideo({
  src,
  tallSrc,
  poster,
  loop = true,
  deferred = false,
  className = "",
}: {
  src: string;
  /** 9:16 variant for portrait phones. */
  tallSrc?: string;
  /** Ignored when `deferred` (the parent shows the poster). */
  poster?: string;
  loop?: boolean;
  /** Above-the-fold hero video: wait for load + idle, parent supplies the poster. */
  deferred?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (onSlowOrMeteredConnection()) return;

    let io: IntersectionObserver | undefined;
    const start = () => {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (video.preload === "none") video.preload = "auto";
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        },
        { threshold: 0.15 }
      );
      io.observe(video);
    };

    let cancel: (() => void) | undefined;
    if (deferred) cancel = afterLoadAndIdle(start);
    else start();
    return () => {
      cancel?.();
      io?.disconnect();
    };
  }, [deferred]);

  const fadeIn = deferred
    ? ` transition-opacity duration-700 motion-reduce:transition-none ${playing ? "opacity-100" : "opacity-0"}`
    : "";

  return (
    <video
      ref={ref}
      className={`${className}${fadeIn}`}
      poster={deferred ? undefined : poster}
      muted
      playsInline
      loop={loop}
      preload="none"
      onPlaying={deferred ? () => setPlaying(true) : undefined}
      aria-hidden
      tabIndex={-1}
    >
      {tallSrc && <source src={tallSrc} type="video/mp4" media="(max-aspect-ratio: 3/4)" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}
