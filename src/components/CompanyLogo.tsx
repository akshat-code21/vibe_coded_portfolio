import { useState } from "react";
import type { Experience } from "./types";

export function CompanyLogo({ logo, fallback }: { logo: Experience["logo"]; fallback: string }) {
  const [failed, setFailed] = useState(false);
  const initials = fallback
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 3);

  return (
    <a
      href={logo.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${fallback} website`}
      // bg-slate-800 is NOT overridden by .dark .bg-white — it stays dark in both modes,
      // so white logos (InterviewBee, Infigon) are always visible.
      className="inline-flex h-16 min-w-36 items-center justify-center border border-slate-700 bg-slate-800 px-4 py-3 text-white transition hover:border-lake hover:bg-lake"
    >
      {failed ? (
        <span className="text-lg font-semibold text-white">{initials}</span>
      ) : (
        <img src={logo.src} alt={logo.alt} className="max-h-9 max-w-32 object-contain" onError={() => setFailed(true)} />
      )}
    </a>
  );
}
