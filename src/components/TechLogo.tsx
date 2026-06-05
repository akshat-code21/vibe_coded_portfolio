import { useState } from "react";
import { techLogos } from "./data";

export function TechLogo({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const [failed, setFailed] = useState(false);
  const logo = techLogos[name];
  const boxSize = size === "lg" ? "size-12" : "size-11";
  const imgSize = size === "lg" ? "size-7" : "size-6";
  const initials = name
    .split(/[ ./-]+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 3);

  if (!logo || failed) {
    return (
      <span className={`${boxSize} inline-flex items-center justify-center text-xs font-semibold text-lake`} aria-hidden="true">
        {initials}
      </span>
    );
  }

  return (
    // inline style for backgroundColor bypasses the .dark .bg-white CSS override,
    // guaranteeing a real white surface so dark/black icons (#000, #010101) are
    // always legible in dark mode.
    <span
      className={`${boxSize} inline-flex items-center justify-center border border-ink/10 p-1.5`}
      style={{ backgroundColor: "#ffffff" }}
      aria-hidden="true"
    >
      <img
        src={logo}
        alt=""
        className={`${imgSize} object-contain`}
        loading="lazy"
        aria-hidden="true"
        onError={() => setFailed(true)}
      />
    </span>
  );
}
