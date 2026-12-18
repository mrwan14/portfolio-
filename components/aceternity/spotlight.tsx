'use client';

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';

import { cn } from '@/lib/utils';

type HeroSpotlightSectionProps = {
  children: React.ReactNode;
  className?: string;
};

function SpotlightFill({
  mouseX,
  mouseY,
}: {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) {
  const background = useMotionTemplate`
    radial-gradient(480px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.05), transparent 45%)
  `;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      style={{ background }}
      aria-hidden
    />
  );
}

/** Static emerald glow + faint grid, always rendered beneath the spotlight */
function AmbientBackdrop() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_70%_55%_at_15%_0%,rgba(16,185,129,0.14),transparent_60%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_80%_70%_at_30%_0%,black,transparent_75%)]"
        aria-hidden
      />
    </>
  );
}

export function HeroSpotlightSection({ children, className }: HeroSpotlightSectionProps) {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const reducedMotion = useReducedMotion();

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <section
      onMouseMove={reducedMotion ? undefined : handleMouseMove}
      className={cn('relative overflow-hidden', className)}
    >
      <AmbientBackdrop />
      {!reducedMotion && <SpotlightFill mouseX={mouseX} mouseY={mouseY} />}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
