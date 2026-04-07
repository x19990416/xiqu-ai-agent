import { Link, useParams } from "react-router-dom";

import { PageHero } from "../components/PageHero";
import { SectionFrame } from "../components/SectionFrame";
import { MetricPanel } from "../components/StageCards";
import { getAriaById } from "../mocks/siteData";

export function AriaDetailPage() {
  const params = useParams();
  const aria = getAriaById(params.id);

  return (
    <div className="page-stack">
      <PageHero
        eyebrow={`${aria.opera} · ${aria.role}`}
        title={aria.title}
        description={aria.summary}
        tone={aria.tone}
        actions={[
          { label: "立即练习", to: "/learning", emphasis: true },
          { label: "问问智能体", to: "/assistant" }
        ]}
        stats={[
          { label: "流派", value: aria.school },
          { label: "难度", value: aria.difficulty },
          { label: "时长", value: aria.duration }
        ]}
      />

      <div className="detail-grid">
        <SectionFrame
          title="唱词折页"
          subtitle="唱段详情页不只给一串歌词，而是给出可练习的重点切口。"
        >
          <div className="lyric-grid">
            {aria.lyricLines.map((line) => (
              <article className={`stage-card lyric-card tone-${aria.tone}`} key={line}>
                <p>{line}</p>
              </article>
            ))}
          </div>
        </SectionFrame>

        <MetricPanel metrics={aria.metrics} title="基础评分预估" tone={aria.tone} />
      </div>

      <div className="detail-grid">
        <SectionFrame
          title="排练重点"
          subtitle="先告诉用户练什么，比直接丢一个录音按钮更有效。"
        >
          <div className="insight-grid">
            {aria.focus.map((item) => (
              <article className={`stage-card insight-card tone-${aria.tone}`} key={item}>
                <strong>{item}</strong>
                <p>{aria.coachNote}</p>
              </article>
            ))}
          </div>
        </SectionFrame>

        <SectionFrame
          title="下一步动作"
          subtitle="唱段详情页应该把用户自然送进学习中心。"
          action={<Link className="inline-link" to="/learning">打开排练场</Link>}
        >
          <div className="stack-list">
            <Link className={`stage-card mini-link-card tone-${aria.tone}`} to="/learning">
              <span>去跟唱</span>
              <strong>生成本段的评分报告</strong>
            </Link>
            <Link className="stage-card mini-link-card tone-ink" to="/assistant">
              <span>问方法</span>
              <strong>让我解释为什么这句难唱</strong>
            </Link>
          </div>
        </SectionFrame>
      </div>
    </div>
  );
}
