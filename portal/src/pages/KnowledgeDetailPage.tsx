import { Link, useParams } from "react-router-dom";

import { PageHero } from "../components/PageHero";
import { SectionFrame } from "../components/SectionFrame";
import { AriaCard, ContentCard, KnowledgeCard } from "../components/StageCards";
import {
  getAriaByIds,
  getContentByIds,
  getKnowledgeById,
  knowledgeItems
} from "../mocks/siteData";

export function KnowledgeDetailPage() {
  const params = useParams();
  const knowledge = getKnowledgeById(params.id);
  const relatedContents = getContentByIds(knowledge.relatedContentIds);
  const relatedArias = getAriaByIds(knowledge.relatedAriaIds);
  const neighbors = knowledgeItems.filter((item) => item.id !== knowledge.id).slice(0, 3);

  return (
    <div className="page-stack">
      <PageHero
        eyebrow={knowledge.category}
        title={knowledge.title}
        description={knowledge.summary}
        tone={knowledge.tone}
        actions={[
          { label: "继续提问", to: "/assistant", emphasis: true },
          { label: "回到搜索", to: "/search" }
        ]}
        aside={
          <div className="hero-side-panel">
            <div className="hero-side-panel__label">题签摘句</div>
            <p>{knowledge.quote}</p>
          </div>
        }
      />

      <SectionFrame
        title="一眼看懂"
        subtitle="知识页要先给结构，再给延展，不做大段百科堆叠。"
      >
        <div className="insight-grid">
          {knowledge.traits.map((trait) => (
            <article className={`stage-card insight-card tone-${knowledge.tone}`} key={trait}>
              <strong>{trait}</strong>
              <p>把这一点带着去看内容，你会更容易从“看见”进入“理解”。</p>
            </article>
          ))}
        </div>
      </SectionFrame>

      <div className="detail-grid">
        <SectionFrame
          title="关联内容"
          subtitle="知识必须带回具体内容，才能形成理解闭环。"
        >
          <div className="card-grid">
            {relatedContents.map((item) => (
              <ContentCard item={item} key={item.id} />
            ))}
          </div>
        </SectionFrame>

        <SectionFrame
          title="继续延展"
          subtitle="从当前知识点跳到邻近概念，形成清晰的知识谱系。"
          action={<Link className="inline-link" to="/assistant">问一个相关问题</Link>}
        >
          <div className="card-grid card-grid--knowledge">
            {neighbors.map((item) => (
              <KnowledgeCard item={item} key={item.id} />
            ))}
          </div>
        </SectionFrame>
      </div>

      {relatedArias.length > 0 ? (
        <SectionFrame
          title="带着知识去练"
          subtitle="当知识能影响练习理解时，学习体验会更完整。"
        >
          <div className="card-grid card-grid--aria">
            {relatedArias.map((item) => (
              <AriaCard item={item} key={item.id} />
            ))}
          </div>
        </SectionFrame>
      ) : null}
    </div>
  );
}
