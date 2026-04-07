import { Link } from "react-router-dom";

import { PageHero } from "../components/PageHero";
import { SectionFrame } from "../components/SectionFrame";
import { ContentCard } from "../components/StageCards";
import { badgeItems, contentItems, profileSnapshot, recentPractice } from "../mocks/siteData";

export function ProfilePage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="我的戏箱"
        title={profileSnapshot.name}
        description={profileSnapshot.intro}
        tone="amber"
        actions={[
          { label: "去打卡", to: "/checkin", emphasis: true },
          { label: "继续练习", to: "/learning" }
        ]}
        stats={[
          { label: "连续打卡", value: `${profileSnapshot.streak} 天` },
          { label: "收藏", value: `${profileSnapshot.favorites}` },
          { label: "学习时长", value: `${profileSnapshot.learningMinutes} 分钟` }
        ]}
        aside={
          <div className="hero-side-panel">
            <div className="hero-side-panel__label">{profileSnapshot.title}</div>
            <p>当前已获得 {profileSnapshot.badges} 枚徽章，适合进入更系统的练唱与知识浏览阶段。</p>
          </div>
        }
      />

      <div className="detail-grid">
        <SectionFrame title="最近收藏" subtitle="把内容资产收进“我的”，形成长期回访入口。">
          <div className="card-grid">
            {contentItems.slice(0, 3).map((item) => (
              <ContentCard item={item} key={item.id} />
            ))}
          </div>
        </SectionFrame>

        <SectionFrame
          title="近期练习"
          subtitle="个人页也应直接看到学习反馈，不要让学习数据藏太深。"
          action={<Link className="inline-link" to="/learning">查看全部</Link>}
        >
          <div className="stack-list">
            {recentPractice.map((entry) => (
              <article className="stage-card practice-log tone-blue" key={entry.id}>
                <div className="practice-log__top">
                  <div>
                    <h3>{entry.title}</h3>
                    <small>{entry.time}</small>
                  </div>
                  <strong>{entry.score}</strong>
                </div>
                <p>{entry.note}</p>
              </article>
            ))}
          </div>
        </SectionFrame>
      </div>

      <SectionFrame title="徽章陈列" subtitle="成长体系要有展示感，才能驱动继续使用。">
        <div className="badge-grid">
          {badgeItems.map((item) => (
            <article className={`stage-card badge-card tone-${item.tone}`} key={item.id}>
              <span className="badge-card__eyebrow">成就</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </SectionFrame>
    </div>
  );
}
