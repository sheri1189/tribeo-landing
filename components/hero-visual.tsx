"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

interface HeroVisualProps {
  front: ReactNode;
  back: ReactNode;
  chip: ReactNode;
  badge: ReactNode;
}

export function HeroVisual({ front, back, chip, badge }: HeroVisualProps) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 18, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 18, mass: 0.6 });
  const frontX = useTransform(springX, (value) => value * 14);
  const frontY = useTransform(springY, (value) => value * 10);
  const backX = useTransform(springX, (value) => value * -20);
  const backY = useTransform(springY, (value) => value * -14);
  const chipX = useTransform(springX, (value) => value * 26);
  const chipY = useTransform(springY, (value) => value * 18);
  const badgeX = useTransform(springX, (value) => value * -30);
  const badgeY = useTransform(springY, (value) => value * -20);

  function onMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    mouseY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  }

  function onMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[620px] xl:max-w-[760px]"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div
        aria-hidden="true"
        className="brand-gradient animate-orb absolute left-1/2 top-1/2 h-[82%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-[4rem] opacity-20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-spin-slow absolute -right-6 -top-8 h-44 w-44 rounded-full border-2 border-dashed border-primary/30 sm:h-56 sm:w-56"
      />
      <div
        aria-hidden="true"
        className="dot-grid absolute -left-8 bottom-6 h-48 w-48 opacity-70 sm:h-64 sm:w-64"
      />
      <div className="relative flex items-start justify-center">
        <motion.div
          style={{ x: frontX, y: frontY }}
          className="relative z-10 w-[56%] max-w-[380px]"
        >
          <div
            className="animate-floaty"
            style={{ "--float-rotate": "-2deg" } as CSSProperties}
          >
            {front}
          </div>
        </motion.div>
        <motion.div
          style={{ x: backX, y: backY }}
          className="relative -ml-[9%] mt-16 w-[52%] max-w-[350px] sm:mt-20"
        >
          <div
            className="animate-floaty-alt"
            style={{ "--float-rotate": "3deg" } as CSSProperties}
          >
            {back}
          </div>
        </motion.div>
      </div>
      <motion.div
        style={{ x: chipX, y: chipY }}
        className="absolute -left-1 bottom-20 z-20 sm:left-0"
      >
        <div className="animate-chip-bob">{chip}</div>
      </motion.div>
      <motion.div
        style={{ x: badgeX, y: badgeY }}
        className="absolute right-0 top-0 z-20 sm:right-2"
      >
        <div className="animate-chip-bob-delayed">{badge}</div>
      </motion.div>
    </div>
  );
}
