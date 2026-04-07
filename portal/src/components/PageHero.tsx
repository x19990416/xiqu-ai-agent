import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import type { Tone } from "../types/domain";

interface HeroAction {
  label: string;
  to: string;
  emphasis?: boolean;
}

interface HeroStat {
  label: string;
  value: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  tone?: Tone;
  actions?: HeroAction[];
  stats?: HeroStat[];
  aside?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  tone = "crimson",
  actions = [],
  stats = [],
  aside
}: PageHeroProps) {
  return (
    <section className={`page-hero tone-${tone}`}>
      <div className="page-hero__halo" />
      <div className="page-hero__content">
        <div className="page-hero__eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
        {actions.length > 0 ? (
          <div className="page-hero__actions">
            {actions.map((action) => (
              <Link
                key={action.to}
                className={
                  action.emphasis
                    ? "stage-button stage-button--primary"
                    : "stage-button stage-button--ghost"
                }
                to={action.to}
              >
                {action.label}
              </Link>
            ))}
          </div>
        ) : null}
        {stats.length > 0 ? (
          <div className="page-hero__stats">
            {stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      {aside ? <div className="page-hero__aside">{aside}</div> : null}
    </section>
  );
}
