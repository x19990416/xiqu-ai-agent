import { Link, useParams } from "react-router-dom";

import { PageHero } from "../components/PageHero";
import { SectionFrame } from "../components/SectionFrame";
import { AriaCard, KnowledgeCard } from "../components/StageCards";
import {
  ariaItems,
  getContentById,
  getKnowledgeByIds
} from "../mocks/siteData";

export function ContentDetailPage() {
  const params = useParams();
  const content = getContentById(params.id);
  const relatedKnowledge = getKnowledgeByIds(content.knowledgeIds);
  const relatedAria = ariaItems.find((item) => item.id === content.ariaId);

  return (
    <div className="page-stack">
      <PageHero
        eyebrow={`${content.opera} · ${content.category}`}
        title={content.title}
        description={content.summary}
        tone={content.tone}
        actions={[
          { label: "问问这折戏", to: "/assistant" },
          { label: "去练相关唱段", to: relatedAria ? `/aria/${relatedAria.id}` : "/learning", emphasis: true }
        ]}
        stats={[
          { label: "时长", value: content.duration },
          { label: "关联知识", value: `${relatedKnowledge.length}` },
          { label: "标签", value: `${content.tags.length}` }
        ]}
        aside={
          <div className={`poster-panel tone-${content.tone}`}>
            <span>主视觉</span>
            <strong>{content.subtitle}</strong>
            <small>{content.note}</small>
          </div>
        }
      />

      <div className="detail-grid">
        <SectionFrame
          title="看点拆解"
          subtitle="不是只给简介，而是把这一折最值得看的层次拆出来。"
        >
          <div className="detail-note-list">
            <article className="stage-card tone-amber detail-note">
              <h3>先看扮相</h3>
              <p>从服饰、头面和身段建立角色第一印象，降低门槛。</p>
            </article>
            <article className="stage-card tone-jade detail-note">
              <h3>再看动作</h3>
              <p>捕捉亮相、水袖、目光与站姿，理解情绪是如何被“做”出来的。</p>
            </article>
            <article className="stage-card tone-ink detail-note">
              <h3>最后听尾腔</h3>
              <p>重点关注收束和拖腔，它们往往最能建立戏曲辨识度。</p>
            </article>
          </div>
        </SectionFrame>

        <SectionFrame
          title="关联知识"
          subtitle="让用户从“觉得好看”进入“开始看懂”。"
          action={<Link className="inline-link" to="/search">继续搜索</Link>}
        >
          <div className="card-grid card-grid--knowledge">
            {relatedKnowledge.map((item) => (
              <KnowledgeCard item={item} key={item.id} />
            ))}
          </div>
        </SectionFrame>
      </div>

      {relatedAria ? (
        <SectionFrame
          title="继续排练"
          subtitle="把内容详情直接转成学习入口，形成浏览到练习的闭环。"
        >
          <div className="card-grid card-grid--aria">
            <AriaCard item={relatedAria} />
          </div>
        </SectionFrame>
      ) : null}
    </div>
  );
}
