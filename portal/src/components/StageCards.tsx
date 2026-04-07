import { Link } from "react-router-dom";

import type {
  AriaItem,
  ChatMessage,
  ContentItem,
  KnowledgeItem,
  PracticeMetric,
  TaskItem,
  Tone
} from "../types/domain";

export function ContentCard({ item }: { item: ContentItem }) {
  return (
    <Link className={`stage-card content-card tone-${item.tone}`} to={`/content/${item.id}`}>
      <div className="content-card__visual">
        <span>{item.category}</span>
        <strong>{item.opera}</strong>
      </div>
      <div className="content-card__body">
        <div className="content-card__meta">
          <small>{item.duration}</small>
          <small>{item.note}</small>
        </div>
        <h3>{item.title}</h3>
        <p>{item.subtitle}</p>
        <div className="tag-row">
          {item.tags.map((tag) => (
            <span className="tag-row__item" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function KnowledgeCard({ item }: { item: KnowledgeItem }) {
  return (
    <Link
      className={`stage-card knowledge-card tone-${item.tone}`}
      to={`/knowledge/${item.id}`}
    >
      <div className="knowledge-card__meta">{item.category}</div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <ul className="bullet-list">
        {item.traits.map((trait) => (
          <li key={trait}>{trait}</li>
        ))}
      </ul>
    </Link>
  );
}

export function AriaCard({ item }: { item: AriaItem }) {
  return (
    <Link className={`stage-card aria-card tone-${item.tone}`} to={`/aria/${item.id}`}>
      <div className="aria-card__header">
        <span>{item.opera}</span>
        <strong>{item.difficulty}</strong>
      </div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <div className="tag-row">
        {item.focus.map((focus) => (
          <span className="tag-row__item" key={focus}>
            {focus}
          </span>
        ))}
      </div>
    </Link>
  );
}

export function TaskCard({ item }: { item: TaskItem }) {
  return (
    <article className={`stage-card task-card tone-${item.tone}`}>
      <div className="task-card__top">
        <div>
          <div className="task-card__label">今日任务</div>
          <h3>{item.title}</h3>
        </div>
        <span>{Math.round(item.progress * 100)}%</span>
      </div>
      <p>{item.detail}</p>
      <div className="progress-track">
        <div className="progress-track__fill" style={{ width: `${item.progress * 100}%` }} />
      </div>
      <small>{item.reward}</small>
    </article>
  );
}

export function PromptPill({
  label,
  onClick
}: {
  label: string;
  onClick?: () => void;
}) {
  return (
    <button className="prompt-pill" onClick={onClick} type="button">
      {label}
    </button>
  );
}

export function ChatBubble({ message }: { message: ChatMessage }) {
  return (
    <article
      className={
        message.role === "assistant"
          ? "chat-bubble chat-bubble--assistant"
          : "chat-bubble chat-bubble--user"
      }
    >
      <span className="chat-bubble__role">
        {message.role === "assistant" ? "梨园向导" : "你"}
      </span>
      <p>{message.text}</p>
      {message.ctaLabel && message.ctaTo ? (
        <Link className="inline-link" to={message.ctaTo}>
          {message.ctaLabel}
        </Link>
      ) : null}
    </article>
  );
}

export function MetricPanel({
  title,
  metrics,
  tone = "blue"
}: {
  title: string;
  metrics: PracticeMetric[];
  tone?: Tone;
}) {
  return (
    <article className={`stage-card metric-panel tone-${tone}`}>
      <div className="metric-panel__header">
        <div className="metric-panel__label">评分面板</div>
        <h3>{title}</h3>
      </div>
      <div className="metric-panel__list">
        {metrics.map((metric) => (
          <div className="metric-row" key={metric.label}>
            <div className="metric-row__top">
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </div>
            <div className="progress-track">
              <div className="progress-track__fill" style={{ width: `${metric.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
