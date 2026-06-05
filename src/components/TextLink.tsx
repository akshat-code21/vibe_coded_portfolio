import { ArrowUpRight } from "lucide-react";

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 border border-ink/10 bg-paper px-3 py-2 text-sm font-semibold text-ink transition hover:border-clay hover:bg-clay hover:text-white"
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}
