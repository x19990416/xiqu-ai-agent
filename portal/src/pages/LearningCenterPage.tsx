import { Link } from "react-router-dom";

import { PageHero } from "../components/PageHero";
import { SectionFrame } from "../components/SectionFrame";
import { MetricPanel, TaskCard } from "../components/StageCards";
import { ariaItems, recentPractice, taskItems } from "../mocks/siteData";

const waveform = [28, 52, 46, 74, 34, 82, 58, 70, 39, 65, 51, 76];

export function LearningCenterPage() {
  const currentAria = ariaItems[0];

  return (
    <div className="page-stack">
      <PageHero
        eyebrow="排练场"
        title="把唱段、评分和建议收进一个练功面板"
        description="学习页的气质应更克制专业，但不能丢掉戏曲特征。它更像排练场，而不是普通播放器。"
        tone="blue"
        actions={[
          { label: "查看唱段详情", to: `/aria/${currentAria.id}` },
          { label: "问唱法建议", to: "/assistant", emphasis: true }
        ]}
        stats={[
          { label: "当前唱段", value: currentAria.title },
          { label: "连续练习", value: "7 天" },
          { label: "本周完成", value: "3 / 5" }
        ]}
      />

      <div className="learning-grid">
        <div className="learning-grid__main">
          <SectionFrame
            title="当前练习"
            subtitle="把示范、录音和节拍感的视觉反馈放在一起，形成专业但清晰的排练体验。"
          >
            <article className="stage-card rehearsal-panel tone-blue">
              <div className="rehearsal-panel__header">
                <div>
                  <div className="rehearsal-panel__eyebrow">{currentAria.opera}</div>
                  <h3>{currentAria.title}</h3>
                </div>
                <Link className="stage-button stage-button--primary" to={`/aria/${currentAria.id}`}>
                  继续练这段
                </Link>
              </div>
              <div className="waveform">
                {waveform.map((value, index) => (
                  <span key={`${value}-${index}`} style={{ height: `${value}%` }} />
                ))}
              </div>
              <div className="tag-row">
                {currentAria.focus.map((item) => (
                  <span className="tag-row__item" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </SectionFrame>

          <MetricPanel metrics={currentAria.metrics} title="本次试唱评分" tone="blue" />

          <SectionFrame
            title="最近练习"
            subtitle="用列表清楚呈现最近表现，帮助用户形成持续反馈。"
          >
            <div className="stack-list">
              {recentPractice.map((entry) => (
                <article className="stage-card practice-log tone-ink" key={entry.id}>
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

        <div className="learning-grid__side">
          <SectionFrame
            title="教唱建议"
            subtitle="建议需要具体，不能只说“继续加油”。"
          >
            <article className="stage-card coach-note tone-jade">
              <div className="coach-note__label">教唱提示</div>
              <p>{currentAria.coachNote}</p>
            </article>
          </SectionFrame>

          <SectionFrame title="今日任务" subtitle="练功页应直接承接打卡任务。">
            <div className="stack-list">
              {taskItems.map((task) => (
                <TaskCard item={task} key={task.id} />
              ))}
            </div>
          </SectionFrame>
        </div>
      </div>
    </div>
  );
}
