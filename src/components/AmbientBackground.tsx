"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Mouse-reactive ambient light spheres built strictly with multi-stop CSS
 * radial-gradient backgrounds (NO CSS `filter: blur`), so Liquid Glass UI's
 * WebGL2 DOM snapshotter captures and refracts them optically through every lens.
 */
export function AmbientBackground() {
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.3);

  const smoothX = useSpring(pointerX, { stiffness: 36, damping: 26, mass: 1.1 });
  const smoothY = useSpring(pointerY, { stiffness: 36, damping: 26, mass: 1.1 });

  const orb1X = useTransform(smoothX, [0, 1], [-80, 80]);
  const orb1Y = useTransform(smoothY, [0, 1], [-55, 65]);

  const orb2X = useTransform(smoothX, [0, 1], [75, -75]);
  const orb2Y = useTransform(smoothY, [0, 1], [50, -60]);

  const orb3X = useTransform(smoothX, [0, 1], [-50, 60]);
  const orb3Y = useTransform(smoothY, [0, 1], [45, -45]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!window.innerWidth || !window.innerHeight) return;
      pointerX.set(e.clientX / window.innerWidth);
      pointerY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerX, pointerY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Orb 1: Apple-blue / cyan caustic */}
      <motion.div
        style={{
          x: orb1X,
          y: orb1Y,
          background:
            "radial-gradient(circle at 50% 50%, rgba(50, 145, 255, 0.24) 0%, rgba(56, 189, 248, 0.12) 34%, rgba(50, 145, 255, 0) 70%)",
        }}
        className="absolute -top-44 -left-32 h-[680px] w-[680px] rounded-full opacity-90 dark:opacity-75"
      />

      {/* Orb 2: Indigo / violet prism */}
      <motion.div
        style={{
          x: orb2X,
          y: orb2Y,
          background:
            "radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.22) 0%, rgba(192, 132, 252, 0.1) 36%, rgba(139, 92, 246, 0) 70%)",
        }}
        className="absolute top-[8%] -right-40 h-[660px] w-[660px] rounded-full opacity-85 dark:opacity-70"
      />

      {/* Orb 3: Warm amber / rose accent lower center */}
      <motion.div
        style={{
          x: orb3X,
          y: orb3Y,
          background:
            "radial-gradient(circle at 50% 50%, rgba(251, 146, 60, 0.18) 0%, rgba(244, 114, 182, 0.08) 38%, rgba(251, 146, 60, 0) 70%)",
        }}
        className="absolute -bottom-56 left-[20%] h-[680px] w-[780px] rounded-full opacity-80 dark:opacity-55"
      />
    </div>
  );
}
