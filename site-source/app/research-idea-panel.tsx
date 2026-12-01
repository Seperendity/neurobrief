import Link from "next/link";
import { paperReadingHref } from "./paper-library";
import { researchIdeas } from "./research-ideas";

export function ResearchIdeaPanel({ issueDate }: { issueDate: string }) {
  const idea = researchIdeas.filter((entry) => entry.date <= issueDate).at(-1);
  if (!idea) return null;

  return (
    <section
      key={idea.date}
      id="research-idea"
      className="ideaPanel"
      aria-labelledby="idea-label idea-question"
      tabIndex={0}
    >
      <header className="ideaMeta">
        <span id="idea-label">研究灵感</span>
        <Link href={paperReadingHref(idea.source.paperId)} aria-label={`灵感来源：${idea.source.label}`}>
          {idea.source.label}
        </Link>
        <span className="ideaHint">滚动阅读</span>
      </header>
      <h2 id="idea-question">{idea.question}</h2>
      <p><strong>最小实验</strong>{idea.experiment}</p>
      <p><strong>如何判断</strong>{idea.decision}</p>
      <p><strong>研究假设</strong>{idea.lead}</p>
      <p><strong>论文启发</strong>{idea.origin}</p>
      <p><strong>验证边界</strong>{idea.scope}</p>
    </section>
  );
}
