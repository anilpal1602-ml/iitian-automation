import React from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className = "",
  titleClassName = "",
  subtitleClassName = ""
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 max-w-3xl ${className}`.trim()}>
      {eyebrow ? (
        <div className="inline-flex items-center gap-3 rounded-full border border-border bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-muted shadow-sm">
          <span className="h-2 w-2 rounded-full bg-accentOrange" />
          {eyebrow}
        </div>
      ) : null}
      {title ? (
        <h2 className={`mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-text sm:text-5xl ${titleClassName}`.trim()}>
          {title}
        </h2>
      ) : null}
      {subtitle ? (
        <p className={`mt-4 text-base text-muted sm:text-lg ${subtitleClassName}`.trim()}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
