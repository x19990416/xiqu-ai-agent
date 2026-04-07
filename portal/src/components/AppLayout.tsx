import { type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { primaryNav, taskItems } from "../mocks/siteData";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const location = useLocation();

  return (
    <div className="app-shell">
      <div className="app-shell__backdrop" />
      <div className="app-shell__curtain app-shell__curtain--left" />
      <div className="app-shell__curtain app-shell__curtain--right" />
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand__mark">戏</span>
          <span className="brand__copy">
            <strong>戏曲智能体</strong>
            <small>数字戏台 · 前端初稿</small>
          </span>
        </Link>
        <nav className="topbar__nav" aria-label="主导航">
          {primaryNav.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                isActive ? "topbar__link topbar__link--active" : "topbar__link"
              }
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="topbar__actions">
          <span className="topbar__chip">MVP</span>
          <Link className="stage-button stage-button--ghost" to="/checkin">
            今日打卡
          </Link>
        </div>
      </header>

      <main className="main-stage">
        <section className="main-stage__content">{children}</section>
        <aside className="main-stage__rail">
          <div className="rail-card tone-ink">
            <div className="rail-card__eyebrow">当前场景</div>
            <h3>{routeLabel(location.pathname)}</h3>
            <p>
              视觉遵循“数字戏台”，工具页更克制，内容页更有开场感，保持戏曲辨识度但不牺牲效率。
            </p>
          </div>
          <div className="rail-card tone-crimson">
            <div className="rail-card__eyebrow">今日日课</div>
            <ul className="rail-list">
              {taskItems.map((task) => (
                <li key={task.id}>
                  <span>{task.title}</span>
                  <strong>{Math.round(task.progress * 100)}%</strong>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </main>

      <nav className="mobile-nav" aria-label="移动底部导航">
        {primaryNav.map((item) => (
          <NavLink
            key={item.to}
            className={({ isActive }) =>
              isActive ? "mobile-nav__link mobile-nav__link--active" : "mobile-nav__link"
            }
            to={item.to}
          >
            <span>{item.shortLabel}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

function routeLabel(pathname: string): string {
  if (pathname.startsWith("/search")) return "搜戏台";
  if (pathname.startsWith("/assistant")) return "问戏台";
  if (pathname.startsWith("/content")) return "内容详情";
  if (pathname.startsWith("/knowledge")) return "知识题签";
  if (pathname.startsWith("/aria")) return "唱段折页";
  if (pathname.startsWith("/learning")) return "排练场";
  if (pathname.startsWith("/checkin")) return "打卡簿";
  if (pathname.startsWith("/me")) return "我的戏箱";
  return "今日开台";
}
