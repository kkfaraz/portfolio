"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { EASE_OUT } from "./motion/Reveal";

interface ImageLightboxProps {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

/**
 * Full-resolution viewer for original source imagery.
 * The image is always shown complete (`object-contain`, intrinsic ratio) —
 * no cropping, no zooming, no stretching.
 */
export function ImageLightbox({
  open,
  onClose,
  src,
  alt,
  width,
  height,
  caption,
}: ImageLightboxProps) {
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 20);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreFocusRef.current?.focus?.();
    };
  }, [open, handleKeyDown]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="portrait-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size view — ${alt}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.28, ease: EASE_OUT }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/92 p-4 backdrop-blur-xl sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.figure
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: reduced ? 0.01 : 0.4, ease: EASE_OUT }}
            className="relative flex max-h-full w-full max-w-6xl flex-col items-center"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close full-size image"
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-surface text-paper transition-colors hover:border-accent/70 hover:text-accent sm:-top-14"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="flex w-full items-center justify-center overflow-hidden rounded-2xl border border-line-strong bg-[#0b0d14] p-1.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95)] sm:p-2.5">
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes="(max-width: 1200px) 96vw, 1152px"
                className="block h-auto max-h-[76svh] w-auto max-w-full object-contain"
                style={{ transform: "none" }}
              />
            </div>
            {caption ? (
              <figcaption className="mt-4 max-w-full rounded-full border border-line bg-ink/85 px-4 py-2 text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted">
                {caption}
              </figcaption>
            ) : null}
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
