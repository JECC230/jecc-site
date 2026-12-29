'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

const LOGO_DRIFT = 0.05;
const SPRING_CONFIG = { stiffness: 50, damping: 20, mass: 0.9 };

// The mark is portrait, so it's sized by height to stay inside the viewport. Two
// native variants instead of a CSS invert: black for light mode, white for dark.
function Mark({ opacity }: { opacity: string }) {
  const base = `absolute left-1/2 top-1/2 h-[min(72vh,640px)] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none ${opacity}`;
  return (
    <>
      <img src="/logo-black.png" alt="" width={806} height={1248} draggable={false} className={`${base} dark:hidden`} />
      <img src="/logo-white.png" alt="" width={806} height={1248} draggable={false} className={`${base} hidden dark:block`} />
    </>
  );
}

export default function InteractiveBackground() {
  const [isMounted, setIsMounted] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, SPRING_CONFIG);
  const smoothY = useSpring(mouseY, SPRING_CONFIG);

  // Centred until the pointer moves, which is also what the server renders.
  const driftX = useMotionValue(0);
  const driftY = useMotionValue(0);
  const logoX = useSpring(driftX, SPRING_CONFIG);
  const logoY = useSpring(driftY, SPRING_CONFIG);

  const lightMask = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)`;

  useEffect(() => {
    setIsMounted(true);
    mouseX.jump(window.innerWidth / 2);
    mouseY.jump(window.innerHeight / 2);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      driftX.set((e.clientX - window.innerWidth / 2) * LOGO_DRIFT);
      driftY.set((e.clientY - window.innerHeight / 2) * LOGO_DRIFT);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, driftX, driftY]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-transparent">
      <div className="absolute inset-0 animate-bob motion-reduce:animate-none">
        {/* The largest thing painted on phones, so it is in the exported HTML
            instead of waiting for hydration. */}
        <motion.div className="absolute inset-0" style={{ x: logoX, y: logoY }}>
          <Mark opacity="opacity-[0.03]" />
        </motion.div>

        {/* The light needs the window's size to know where to start. */}
        {isMounted && (
          <motion.div className="absolute inset-0" style={{ maskImage: lightMask, WebkitMaskImage: lightMask }}>
            <motion.div className="absolute inset-0" style={{ x: logoX, y: logoY }}>
              <Mark opacity="opacity-[0.08]" />
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
