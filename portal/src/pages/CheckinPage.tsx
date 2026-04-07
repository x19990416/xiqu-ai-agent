import { PageHero } from "../components/PageHero";
import { SectionFrame } from "../components/SectionFrame";
import { TaskCard } from "../components/StageCards";
import { badgeItems, taskItems, weeklyMarks } from "../mocks/siteData";

export function CheckinPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="打卡簿"
        title="让看戏、学戏、练戏形成连续节奏"
        description="成长页不只是列任务，而要把节奏、反馈和成就感组织成可持续的日常习惯。"
        tone="jade"
        stats={[
          { label: "连续打卡", value: "7 天" },
          { label: "本周完成", value: "5 / 7" },
          { label: "待领取徽章", value: "1" }
        ]}
      />

      <div className="detail-grid">
        <SectionFrame title="今日任务" subtitle="任务要覆盖内容消费、知识学习与练唱三条主链路。">
          <div className="stack-list">
            {taskItems.map((item) => (
              <TaskCard item={item} key={item.id} />
            ))}
          </div>
        </SectionFrame>

        <SectionFrame title="本周节奏" subtitle="用更有仪式感的方式展示连续学习，而不是生硬表格。">
          <article className="stage-card weekly-board tone-jade">
            <div className="weekly-board__header">
              <span>本周戏台簿</span>
              <strong>完成 5 天</strong>
            </div>
            <div className="weekly-board__grid">
              {weeklyMarks.map((item) => (
                <div
                  className={item.done ? "weekly-board__cell weekly-board__cell--done" : "weekly-board__cell"}
                  key={item.day}
                >
                  <span>{item.day}</span>
                </div>
              ))}
            </div>
          </article>
        </SectionFrame>
      </div>

      <SectionFrame title="下一枚徽章" subtitle="徽章要有陈列感，也要有明确的获得条件。">
        <div className="badge-grid">
          {badgeItems.map((item) => (
            <article className={`stage-card badge-card tone-${item.tone}`} key={item.id}>
              <span className="badge-card__eyebrow">目标徽章</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </SectionFrame>
    </div>
  );
}
