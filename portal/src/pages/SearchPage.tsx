import { useState } from "react";

import { PageHero } from "../components/PageHero";
import { SectionFrame } from "../components/SectionFrame";
import { AriaCard, ContentCard, KnowledgeCard, PromptPill } from "../components/StageCards";
import { ariaItems, contentItems, knowledgeItems, searchSuggestions } from "../mocks/siteData";

type SearchTab = "all" | "content" | "knowledge" | "aria";

export function SearchPage() {
  const [query, setQuery] = useState("武家坡");
  const [tab, setTab] = useState<SearchTab>("all");

  const normalizedQuery = query.trim();

  const contentResults = contentItems.filter((item) =>
    `${item.title}${item.subtitle}${item.tags.join("")}${item.summary}`.includes(normalizedQuery)
  );
  const knowledgeResults = knowledgeItems.filter((item) =>
    `${item.title}${item.category}${item.summary}${item.traits.join("")}`.includes(normalizedQuery)
  );
  const ariaResults = ariaItems.filter((item) =>
    `${item.title}${item.opera}${item.summary}${item.focus.join("")}`.includes(normalizedQuery)
  );

  return (
    <div className="page-stack">
      <PageHero
        eyebrow="搜戏台"
        title="一搜即连内容、知识与唱段"
        description="搜索不是只返回一个结果列表，而是把同一个关键词拆成名段、知识点、唱段和后续学习入口。"
        tone="blue"
        stats={[
          { label: "综合结果", value: `${contentResults.length + knowledgeResults.length + ariaResults.length}` },
          { label: "内容结果", value: `${contentResults.length}` },
          { label: "知识结果", value: `${knowledgeResults.length}` }
        ]}
      />

      <section className="section-frame search-panel">
        <div className="search-box">
          <input
            aria-label="搜索戏曲内容"
            className="search-box__input"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索剧目、行当、唱段、人物"
            value={query}
          />
          <button className="stage-button stage-button--primary" type="button">
            搜一下
          </button>
        </div>
        <div className="prompt-row">
          {searchSuggestions.map((item) => (
            <PromptPill key={item.id} label={item.label} onClick={() => setQuery(item.label)} />
          ))}
        </div>
        <div className="tab-row">
          {[
            { key: "all", label: "综合" },
            { key: "content", label: "内容" },
            { key: "knowledge", label: "知识" },
            { key: "aria", label: "唱段" }
          ].map((item) => (
            <button
              key={item.key}
              className={tab === item.key ? "tab-row__item tab-row__item--active" : "tab-row__item"}
              onClick={() => setTab(item.key as SearchTab)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {(tab === "all" || tab === "content") && (
        <SectionFrame
          title="内容结果"
          subtitle="优先返回适合浏览和进入兴趣的内容卡。"
        >
          <div className="card-grid">
            {contentResults.length > 0 ? (
              contentResults.map((item) => <ContentCard item={item} key={item.id} />)
            ) : (
              <EmptyState text="没有找到内容结果，试试搜索“青衣”或“贵妃醉酒”。" />
            )}
          </div>
        </SectionFrame>
      )}

      {(tab === "all" || tab === "knowledge") && (
        <SectionFrame
          title="知识结果"
          subtitle="帮助用户快速补足看懂内容所需的知识背景。"
        >
          <div className="card-grid card-grid--knowledge">
            {knowledgeResults.length > 0 ? (
              knowledgeResults.map((item) => <KnowledgeCard item={item} key={item.id} />)
            ) : (
              <EmptyState text="没有找到知识结果，可以试试“水袖”或“行当”。" />
            )}
          </div>
        </SectionFrame>
      )}

      {(tab === "all" || tab === "aria") && (
        <SectionFrame
          title="唱段结果"
          subtitle="把搜索直接转成学习入口，而不是停留在浏览。"
        >
          <div className="card-grid card-grid--aria">
            {ariaResults.length > 0 ? (
              ariaResults.map((item) => <AriaCard item={item} key={item.id} />)
            ) : (
              <EmptyState text="没有找到唱段结果，可以试试搜索“海岛冰轮初转腾”。" />
            )}
          </div>
        </SectionFrame>
      )}
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return <div className="empty-state">{text}</div>;
}
