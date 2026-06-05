import { cloneElement } from "react";

export function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactElement<{ className?: string }>;
}) {
  const icon = cloneElement(children, {
    className: ["size-4", children.props.className].filter(Boolean).join(" "),
  });

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className="inline-flex size-10 items-center justify-center border border-ink/10 bg-white text-ink/66 transition hover:border-lake hover:bg-lake hover:text-white"
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
    >
      {icon}
    </a>
  );
}
