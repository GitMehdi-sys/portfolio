"use client";

import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

export default function MotionPreferences({ children }: { children: React.ReactNode }) {
  const { reducedMotion, ready } = usePerfProfile();
  // Motion emits a development-only notice whenever it disables transforms
  // for a user's reduced-motion setting. Keep development animations visible
  // for design work; the portfolio still applies its own reduced-motion
  // fallbacks, and production continues to honor the user's preference.
  const motionMode = process.env.NODE_ENV === "development"
    ? "never"
    : ready
      ? (reducedMotion ? "always" : "never")
      : "user";

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.motion = reducedMotion ? "off" : "on";
    return () => {
      delete document.documentElement.dataset.motion;
    };
  }, [ready, reducedMotion]);

  return (
    <MotionConfig reducedMotion={motionMode}>
      {children}
    </MotionConfig>
  );
}
