"use client";

import { useEffect } from "react";

export default function RootRedirectPage() {
  useEffect(() => {
    window.location.replace("/en/");
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050508] text-sm text-white/60">
      <a
        href="/en/"
        className="underline decoration-white/30 underline-offset-4 hover:text-white"
      >
        Redirecting to English version…
      </a>
    </main>
  );
}
