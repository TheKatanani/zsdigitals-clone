"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(next);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed end-0 top-0 z-50 h-screen w-[3px] bg-transparent"
    >
      <div
        className="w-full rounded-full bg-gradient-to-b from-[#7C3AED] to-[#A855F7] transition-[height] duration-75"
        style={{ height: `${Math.max(progress, 8)}%` }}
      />
    </div>
  );
}
