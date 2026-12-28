"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

/**
 * Subtle pointer-following glow. Only enabled on fine pointers and never for
 * users who prefer reduced motion. Purely decorative (pointer-events: none).
 */
export function CursorGlow() {
  const reduced = useReducedMotion();
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const springX = useSpring(x, { stiffness: 120, damping: 22, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 120, damping: 22, mass: 0.35 });

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const handleLeave = () => {
      x.set(-1000);
      y.set(-1000);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
    };
  }, [reduced, x, y]);

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-[520px] w-[520px] rounded-full opacity-70 mix-blend-screen lg:block"
      style={{
        x: springX,
        y: springY,
        marginLeft: -260,
        marginTop: -260,
        background:
          "radial-gradient(circle, rgba(109,139,255,0.10) 0%, rgba(109,139,255,0.045) 38%, transparent 68%)",
      }}
    />
  );
}
