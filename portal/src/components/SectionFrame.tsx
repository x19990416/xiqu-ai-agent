import type { ReactNode } from "react";

interface SectionFrameProps {
  title: string;
  subtitle: string;
  action?: ReactNode;
  children: ReactNode;
}

export function SectionFrame({
  title,
  subtitle,
  action,
  children
}: SectionFrameProps) {
  return (
    <section className="section-frame">
      <header className="section-frame__header">
        <div>
          <div className="section-frame__title">{title}</div>
          <p>{subtitle}</p>
        </div>
        {action ? <div className="section-frame__action">{action}</div> : null}
      </header>
      {children}
    </section>
  );
}
