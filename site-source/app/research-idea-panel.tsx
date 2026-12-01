import Link from "next/link";
import { paperReadingHref } from "./paper-library";
import { researchIdeas } from "./research-ideas";

export function ResearchIdeaPanel({ issueDate }: { issueDate: string }) {
  const idea = researchIdeas.filter((entry) => entry.date <= issueDate).at(-1);
  if (!idea) return null;

  return (
    <section key={idea.date} className="ideaPanel" aria-labelledby="idea-question" id="research-idea">
      <header className="ideaMeta">
        <span>研究灵感</span>
        <time dateTime={idea.date}>{idea.date.replaceAll("-", ".")}</time>
      </header>
      <h2 id="idea-question">{idea.question}</h2>
      <p className="ideaLead">{idea.lead}</p>
      <div className="ideaSource">灵感来源 <Link href={paperReadingHref(idea.source.paperId)}>{idea.source.label}</Link></div>
      <details className="ideaDetails">
        <summary><span className="ideaWhenClosed">展开实验思路</span><span className="ideaWhenOpen">收起实验思路</span></summary>
        <dl>
          <dt>论文启发</dt><dd>{idea.origin}</dd>
          <dt>最小实验</dt><dd>{idea.experiment}</dd>
          <dt>如何判断</dt><dd>{idea.decision}</dd>
          <dt>验证边界</dt><dd>{idea.scope}</dd>
        </dl>
      </details>
    </section>
  );
}
