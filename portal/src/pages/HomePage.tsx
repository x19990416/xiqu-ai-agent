import { useState } from "react";
import { Link } from "react-router-dom";

import { HeroShowcase } from "../components/HeroShowcase";
import { PageHero } from "../components/PageHero";
import { SectionFrame } from "../components/SectionFrame";
import { AriaCard, ContentCard, KnowledgeCard, TaskCard } from "../components/StageCards";
import { ariaItems, contentItems, knowledgeItems, taskItems } from "../mocks/siteData";

type HomeSceneKey = "opening" | "practice" | "knowledge" | "aria";

interface HomeScene {
  key: HomeSceneKey;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  to: string;
}

const mobileScenes: HomeScene[] = [
  {
    key: "opening",
    label: "开场",
    eyebrow: "今日开场",
    title: "先看最容易入戏的内容",
    description: "把高辨识度的内容压到手机首屏里，先建立印象，再继续往下走。",
    ctaLabel: "进入搜索",
    to: "/search"
  },
  {
    key: "practice",
    label: "功课",
    eyebrow: "今日功课",
    title: "一眼知道今天要做什么",
    description: "把浏览、学习和跟唱拆成轻任务，不在手机上堆出一条长长的信息河。",
    ctaLabel: "去打卡",
    to: "/checkin"
  },
  {
    key: "knowledge",
    label: "入门",
    eyebrow: "懂戏入门",
    title: "先把行当和程式看明白",
    description: "知识卡只保留最核心的入口，后续再交给搜索和知识详情继续展开。",
    ctaLabel: "看知识",
    to: "/knowledge/sheng-dan-jing-chou"
  },
  {
    key: "aria",
    label: "练唱",
    eyebrow: "先听后练",
    title: "把经典唱段作为学习切口",
    description: "先听示范，再进入练唱和评分，手机端只保留一个清晰的学习入口。",
    ctaLabel: "去排练",
    to: "/learning"
  }
];

export function HomePage() {
  const [activeScene, setActiveScene] = useState<HomeSceneKey>("opening");
  const scene = mobileScenes.find((item) => item.key === activeScene) ?? mobileScenes[0];

  return (
    <div className="page-stack home-page">
      <PageHero
        eyebrow="今夜开台"
        title="让戏曲先以轻盈的设计感，重新进入第一眼"
        description="我把首页改成更接近高完成度设计稿的表达：大圆角白卡片、拼贴式主视觉、轻空气感背景，再用戏曲自己的色彩和内容结构把它立住。"
        tone="crimson"
        actions={[
          { label: "先逛首页", to: "/search", emphasis: true },
          { label: "问问智能体", to: "/assistant" }
        ]}
        stats={[
          { label: "今日精选", value: "04" },
          { label: "入门知识卡", value: "12" },
          { label: "可练唱段", value: "03" }
        ]}
        aside={<HeroShowcase />}
      />

      <div className="home-mobile-stack">
        <SectionFrame
          title="手机端先看一个场景"
          subtitle="不要把所有模块一次摊开，先给用户一个明确入口，再通过切换继续看。"
          action={<Link className="inline-link" to={scene.to}>{scene.ctaLabel}</Link>}
        >
          <div className="home-scene-switch" role="tablist" aria-label="首页场景切换">
            {mobileScenes.map((item) => (
              <button
                key={item.key}
                aria-pressed={activeScene === item.key}
                className={
                  activeScene === item.key
                    ? "tab-row__item tab-row__item--active"
                    : "tab-row__item"
                }
                onClick={() => setActiveScene(item.key)}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="home-scene-panel">
            <div className="home-scene-panel__header">
              <div>
                <div className="section-frame__title">{scene.eyebrow}</div>
                <h2>{scene.title}</h2>
                <p>{scene.description}</p>
              </div>
            </div>
            {renderScenePreview(activeScene)}
          </div>
        </SectionFrame>
      </div>

      <div className="home-desktop-stack">
        <div className="showcase-grid">
          <div className="showcase-grid__main">
            <SectionFrame
              title="今日开场"
              subtitle="优先呈现适合新用户入戏的高辨识度内容，先建立审美，再引导理解。"
              action={<Link className="inline-link" to="/search">查看更多</Link>}
            >
              <div className="card-grid card-grid--feature">
                {contentItems.slice(0, 3).map((item) => (
                  <ContentCard item={item} key={item.id} />
                ))}
              </div>
            </SectionFrame>
          </div>

          <div className="showcase-grid__side">
            <SectionFrame
              title="今日功课"
              subtitle="围绕看、学、唱设计轻任务，形成持续使用习惯。"
            >
              <div className="stack-list">
                {taskItems.map((task) => (
                  <TaskCard item={task} key={task.id} />
                ))}
              </div>
            </SectionFrame>
          </div>
        </div>

        <SectionFrame
          title="懂戏入门"
          subtitle="知识页不做百科堆砌，而是做可快速理解、可继续跳转的题签式入口。"
        >
          <div className="card-grid card-grid--knowledge">
            {knowledgeItems.slice(0, 4).map((item) => (
              <KnowledgeCard item={item} key={item.id} />
            ))}
          </div>
        </SectionFrame>

        <SectionFrame
          title="先听后练"
          subtitle="把经典唱段作为学习切口，先听示范，再开始跟唱和评分。"
          action={<Link className="inline-link" to="/learning">进入排练场</Link>}
        >
          <div className="card-grid card-grid--aria">
            {ariaItems.map((item) => (
              <AriaCard item={item} key={item.id} />
            ))}
          </div>
        </SectionFrame>
      </div>
    </div>
  );
}

function renderScenePreview(sceneKey: HomeSceneKey) {
  switch (sceneKey) {
    case "opening":
      return (
        <div className="home-scene-preview">
          <div className="card-grid home-scene-preview__grid">
            {contentItems.slice(0, 2).map((item) => (
              <ContentCard item={item} key={item.id} />
            ))}
          </div>
        </div>
      );
    case "practice":
      return (
        <div className="home-scene-preview">
          <div className="stack-list">
            {taskItems.slice(0, 2).map((task) => (
              <TaskCard item={task} key={task.id} />
            ))}
          </div>
        </div>
      );
    case "knowledge":
      return (
        <div className="home-scene-preview">
          <div className="card-grid home-scene-preview__grid">
            {knowledgeItems.slice(0, 2).map((item) => (
              <KnowledgeCard item={item} key={item.id} />
            ))}
          </div>
        </div>
      );
    case "aria":
      return (
        <div className="home-scene-preview">
          <div className="card-grid home-scene-preview__grid">
            {ariaItems.slice(0, 2).map((item) => (
              <AriaCard item={item} key={item.id} />
            ))}
          </div>
        </div>
      );
    default:
      return null;
  }
}
