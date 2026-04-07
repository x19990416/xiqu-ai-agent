import { useState } from "react";
import { Link } from "react-router-dom";

import { PageHero } from "../components/PageHero";
import { SectionFrame } from "../components/SectionFrame";
import { ChatBubble, PromptPill } from "../components/StageCards";
import { assistantMessages, assistantPrompts } from "../mocks/siteData";
import type { ChatMessage } from "../types/domain";

export function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(assistantMessages);
  const [draft, setDraft] = useState("");

  function handleSend(text: string) {
    const nextText = text.trim();
    if (!nextText) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: nextText
    };

    const assistantReply = createAssistantReply(nextText);

    setMessages((current) => [...current, userMessage, assistantReply]);
    setDraft("");
  }

  return (
    <div className="page-stack">
      <PageHero
        eyebrow="问戏台"
        title="把搜索、讲解、点播和练习都收进一个入口"
        description="这个对话页不是纯聊天窗，而是平台的总入口。问一句，系统就该帮你落到内容、知识或学习动作上。"
        tone="ink"
        actions={[
          { label: "去搜内容", to: "/search" },
          { label: "进入练功", to: "/learning", emphasis: true }
        ]}
      />

      <div className="assistant-layout">
        <SectionFrame
          title="对话线程"
          subtitle="回答不是停在文字，而是要把你带到可执行的下一步。"
        >
          <div className="chat-thread">
            {messages.map((message) => (
              <ChatBubble key={message.id} message={message} />
            ))}
          </div>
          <div className="composer">
            <textarea
              className="composer__input"
              onChange={(event) => setDraft(event.target.value)}
              placeholder="例如：推荐一段适合入门的昆曲，或我想练《贵妃醉酒》"
              rows={3}
              value={draft}
            />
            <div className="composer__actions">
              <button
                className="stage-button stage-button--primary"
                onClick={() => handleSend(draft)}
                type="button"
              >
                发送
              </button>
            </div>
          </div>
        </SectionFrame>

        <div className="assistant-side">
          <SectionFrame
            title="快捷提问"
            subtitle="用问题来驱动页面跳转，而不是把用户困在一个聊天框里。"
          >
            <div className="prompt-row">
              {assistantPrompts.map((item) => (
                <PromptPill key={item.id} label={item.label} onClick={() => handleSend(item.label)} />
              ))}
            </div>
          </SectionFrame>

          <SectionFrame
            title="能力入口"
            subtitle="对话之外，也要有明确的功能卡片。"
          >
            <div className="stack-list">
              <Link className="stage-card mini-link-card tone-crimson" to="/content/guifei-zui-jiu">
                <span>点播名段</span>
                <strong>先看《贵妃醉酒》</strong>
              </Link>
              <Link className="stage-card mini-link-card tone-blue" to="/knowledge/qing-yi">
                <span>讲解知识</span>
                <strong>理解“青衣”从哪里入手</strong>
              </Link>
              <Link className="stage-card mini-link-card tone-jade" to="/learning">
                <span>开始练唱</span>
                <strong>进排练场，直接看评分面板</strong>
              </Link>
            </div>
          </SectionFrame>
        </div>
      </div>
    </div>
  );
}

function createAssistantReply(text: string): ChatMessage {
  if (text.includes("孩子")) {
    return {
      id: `assistant-${Date.now()}`,
      role: "assistant",
      text:
        "如果是亲子场景，我建议先从色彩鲜明、动作辨识度高的内容切入，再补一个“生旦净丑”的启蒙知识卡。",
      ctaLabel: "先看入门知识",
      ctaTo: "/knowledge/sheng-dan-jing-chou"
    };
  }

  if (text.includes("练") || text.includes("唱")) {
    return {
      id: `assistant-${Date.now()}`,
      role: "assistant",
      text:
        "你可以直接进排练场，先练《海岛冰轮初转腾》。它的句头和尾腔很适合做音准、节奏、咬字的基础评分。",
      ctaLabel: "打开唱段详情",
      ctaTo: "/aria/hai-dao-bing-lun"
    };
  }

  return {
    id: `assistant-${Date.now()}`,
    role: "assistant",
    text:
      "这条问题更适合从一段高辨识度内容开始，我建议先打开《武家坡》，再结合“西皮与二黄”的知识卡去理解为什么它容易翻红。",
    ctaLabel: "打开《武家坡》",
    ctaTo: "/content/wu-jia-po"
  };
}
