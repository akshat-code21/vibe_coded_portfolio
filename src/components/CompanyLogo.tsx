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
      className="inline-flex h-16 min-w-36 items-center justify-center border border-ink/10 bg-white px-4 py-3 text-ink transition hover:border-lake hover:bg-lake hover:text-white"
    >
      {failed ? (
        <span className="text-lg font-semibold">{initials}</span>
      ) : (
        <img src={logo.src} alt={logo.alt} className="max-h-9 max-w-32 object-contain" onError={() => setFailed(true)} />
      )}
    </a>
  );
}
